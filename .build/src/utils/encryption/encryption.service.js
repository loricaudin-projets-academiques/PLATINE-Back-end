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
exports.EncryptionService = void 0;
const crypto = __importStar(require("crypto"));
const logger_1 = __importDefault(require("@/utils/logger"));
class EncryptionService {
    constructor(keyProvider) {
        this.keyProvider = keyProvider;
        this.ALGORITHM = 'aes-256-gcm';
        this.KEY_LENGTH = 32;
    }
    async encrypt(text, keyId) {
        try {
            const keyHex = await this.keyProvider.getKey(keyId);
            const key = Buffer.from(keyHex.value, 'hex').slice(0, this.KEY_LENGTH);
            const iv = crypto.randomBytes(16);
            const cipher = crypto.createCipheriv(this.ALGORITHM, key, iv);
            let encrypted = cipher.update(text, 'utf8', 'hex');
            encrypted += cipher.final('hex');
            const authTag = cipher.getAuthTag();
            const version = await this.keyProvider.getCurrentKeyVersion(keyHex.id);
            return {
                value: `${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted}`,
                keyId: keyHex.id,
                version
            };
        }
        catch (error) {
            logger_1.default.error('Encryption failed:', { error, keyId });
            throw new Error('Encryption failed');
        }
    }
    async decrypt(data) {
        try {
            const keyHex = await this.keyProvider.getKey(data.keyId, data.version);
            const key = Buffer.from(keyHex.value, 'hex').slice(0, this.KEY_LENGTH);
            const [ivHex, authTagHex, encrypted] = data.value.split(':');
            const iv = Buffer.from(ivHex, 'hex');
            const authTag = Buffer.from(authTagHex, 'hex');
            const decipher = crypto.createDecipheriv(this.ALGORITHM, key, iv);
            decipher.setAuthTag(authTag);
            let decrypted = decipher.update(encrypted, 'hex', 'utf8');
            decrypted += decipher.final('utf8');
            return decrypted;
        }
        catch (error) {
            logger_1.default.error('Decryption failed:', { error, ...data });
            throw new Error('Decryption failed');
        }
    }
}
exports.EncryptionService = EncryptionService;
