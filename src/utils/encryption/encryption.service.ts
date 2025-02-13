import * as crypto from 'crypto';
import logger from '@/utils/logger';
import { EncryptedData, IKeyProvider } from '@/types/encryption.types';

export class EncryptionService {
  private readonly ALGORITHM = 'aes-256-gcm';
  private readonly KEY_LENGTH = 32;

  constructor(private keyProvider: IKeyProvider) { }

  async encrypt(text: string, keyId: string | null): Promise<EncryptedData> {
    try {
      // keyId peut être null, donc on le convertit en undefined si c'est le cas
      const keyHex = await this.keyProvider.getKey(keyId || undefined);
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

    } catch (error) {
      logger.error('Encryption failed:', { error, keyId });
      throw new Error('Encryption failed');
    }
  }


  async decrypt(data: EncryptedData): Promise<string> {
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

    } catch (error) {
      logger.error('Decryption failed:', { error, ...data });
      throw new Error('Decryption failed');
    }
  }

  public async decryptField(
    value: string,
    keyId: string,
    version: number
  ): Promise<string> {
    try {
      return await this.decrypt({
        value,
        keyId,
        version
      });
    } catch (error) {
      logger.error('Decryption error:', { error, keyId });
      return '[DECRYPTION_ERROR]';
    }
  }

}
