export interface EncryptedData {
    value: string;
    keyId: string;
    version: number;
}

export interface IKeyProvider {
    getKey(keyId: string, version?: number): Promise<{id: string, value: string}>;
    getCurrentKeyVersion(keyId: string): Promise<number>;
    rotateKey(keyId: string): Promise<void>;
}