import { PrismaClient as KeysDB } from "../../../prisma/generated/keys-client";
import * as crypto from "crypto";
import prismaKey from "@/libs/prismaKey";
import logger from "@/utils/logger";
import { IKeyProvider } from "@/types/encryption.types";

interface KeyData {
    id: string;
    value: string;
}

class KeyProviderError extends Error {
    constructor(
        message: string,
        public readonly keyId?: string,
        public readonly version?: number
    ) {
        super(message);
        this.name = "KeyProviderError";
    }
}

export class DatabaseKeyProvider implements IKeyProvider {
    private readonly prismaKeys: KeysDB;
    private static readonly KEY_LENGTH = 32;

    constructor() {
        this.prismaKeys = prismaKey;
    }

    private static generateNewKey(): string {
        return crypto.randomBytes(DatabaseKeyProvider.KEY_LENGTH).toString("hex");
    }

    private async createInitialKey(keyId?: string): Promise<KeyData> {
        const newKey = DatabaseKeyProvider.generateNewKey();
        const keyData = {
            currentKey: newKey,
            ...(keyId && { id: keyId }),
            keyVersions: {
                create: {
                    version: 1,
                    key: newKey,
                    active: true,
                },
            },
        };

        const keyCreated = await this.prismaKeys.encryptionKey.create({
            data: keyData,
            include: { keyVersions: true },
        });

        logger.info(`Created new encryption key: ${keyCreated.id}`);

        return {
            id: keyCreated.id,
            value: newKey,
        };
    }

    private async getKeyVersion(keyId: string, version: number): Promise<KeyData> {
        const keyVersion = await this.prismaKeys.keyVersion.findUnique({
            where: {
                keyId_version: { keyId, version },
            },
        });

        if (!keyVersion) {
            throw new KeyProviderError(`Key version ${version} not found`, keyId, version);
        }

        return {
            value: keyVersion.key,
            id: keyVersion.keyId,
        };
    }

    private async getLatestKeyVersion(keyId: string): Promise<KeyData> {
        const encryptionKey = await this.prismaKeys.encryptionKey.findUnique({
            where: { id: keyId },
            include: {
                keyVersions: {
                    where: { active: true },
                    orderBy: { version: "desc" },
                    take: 1,
                },
            },
        });

        if (!encryptionKey) {
            return this.createInitialKey(keyId);
        }

        return {
            value: encryptionKey.currentKey,
            id: encryptionKey.id,
        };
    }

    async getKey(keyId: string | undefined, version?: number): Promise<KeyData> {
        try {
            // Si keyId est undefined, créer une nouvelle clé
            if (keyId === undefined) {
                return this.createInitialKey();
            }

            if (version) {
                return this.getKeyVersion(keyId, version);
            }

            return this.getLatestKeyVersion(keyId);
        } catch (error) {
            if (error instanceof KeyProviderError) {
                throw error;
            }

            logger.error("Error in getKey:", { error, keyId, version });
            throw new KeyProviderError("Failed to get encryption key", keyId, version);
        }
    }

    async getCurrentKeyVersion(keyId: string): Promise<number> {
        try {
            const latest = await this.prismaKeys.keyVersion.findFirst({
                where: { keyId, active: true },
                orderBy: { version: "desc" },
                select: { version: true },
            });

            if (!latest) {
                await this.createInitialKey(keyId);
                return 1;
            }

            return latest.version;
        } catch (error) {
            logger.error("Error in getCurrentKeyVersion:", { error, keyId });
            throw new KeyProviderError("Failed to get current key version", keyId);
        }
    }

    async rotateKey(keyId: string): Promise<void> {
        try {
            const currentVersion = await this.getCurrentKeyVersion(keyId);
            const newKey = DatabaseKeyProvider.generateNewKey();

            await this.prismaKeys.$transaction([
                this.prismaKeys.keyVersion.create({
                    data: {
                        keyId,
                        version: currentVersion + 1,
                        key: newKey,
                        active: true,
                    },
                }),
                this.prismaKeys.encryptionKey.update({
                    where: { id: keyId },
                    data: { currentKey: newKey },
                }),
            ]);

            logger.info(`Rotated key: ${keyId} to version ${currentVersion + 1}`);
        } catch (error) {
            logger.error("Error in rotateKey:", { error, keyId });
            throw new KeyProviderError("Failed to rotate key", keyId);
        }
    }
}
