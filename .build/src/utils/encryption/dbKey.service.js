"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseKeyProvider = void 0;
const crypto = __importStar(require("crypto"));
const prismaKey_1 = __importDefault(require("@/libs/prismaKey"));
const logger_1 = __importDefault(require("@/utils/logger"));
class KeyProviderError extends Error {
    constructor(message, keyId, version) {
        super(message);
        this.keyId = keyId;
        this.version = version;
        this.name = "KeyProviderError";
    }
}
class DatabaseKeyProvider {
    constructor() {
        this.prismaKeys = prismaKey_1.default;
    }
    static generateNewKey() {
        return crypto.randomBytes(DatabaseKeyProvider.KEY_LENGTH).toString("hex");
    }
    async createInitialKey(keyId) {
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
        logger_1.default.info(`Created new encryption key: ${keyCreated.id}`);
        return {
            id: keyCreated.id,
            value: newKey,
        };
    }
    async getKeyVersion(keyId, version) {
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
    async getLatestKeyVersion(keyId) {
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
    async getKey(keyId, version) {
        try {
            if (!keyId) {
                return this.createInitialKey();
            }
            if (version) {
                return this.getKeyVersion(keyId, version);
            }
            return this.getLatestKeyVersion(keyId);
        }
        catch (error) {
            if (error instanceof KeyProviderError) {
                throw error;
            }
            logger_1.default.error("Error in getKey:", { error, keyId, version });
            throw new KeyProviderError("Failed to get encryption key", keyId, version);
        }
    }
    async getCurrentKeyVersion(keyId) {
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
        }
        catch (error) {
            logger_1.default.error("Error in getCurrentKeyVersion:", { error, keyId });
            throw new KeyProviderError("Failed to get current key version", keyId);
        }
    }
    async rotateKey(keyId) {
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
            logger_1.default.info(`Rotated key: ${keyId} to version ${currentVersion + 1}`);
        }
        catch (error) {
            logger_1.default.error("Error in rotateKey:", { error, keyId });
            throw new KeyProviderError("Failed to rotate key", keyId);
        }
    }
}
exports.DatabaseKeyProvider = DatabaseKeyProvider;
DatabaseKeyProvider.KEY_LENGTH = 32;
