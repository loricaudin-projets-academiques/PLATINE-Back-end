"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthentificationService = void 0;
const prisma_1 = __importDefault(require("@/libs/prisma"));
const encryption_service_1 = require("@/utils/encryption/encryption.service");
const check_1 = require("@/utils/check");
const dbKey_service_1 = require("@/utils/encryption/dbKey.service");
class AuthentificationService {
    constructor(encryptionService) {
        this.encryptionService = encryptionService;
    }
    async initConnection(username, pwd) {
        username = username.trim();
        pwd = pwd.trim();
        if (!(0, check_1.checkIsUsernameValid)(username)) {
            return false;
        }
        if (!(0, check_1.checkIsPasswordValid)(pwd)) {
            return false;
        }
        try {
            const user = await prisma_1.default.user.findUnique({
                where: {
                    identifier: username
                }
            });
            if (!user)
                return false;
            const mdp = await this.encryptionService.decrypt({
                value: user.password,
                keyId: user.password_key_id, //TODO a revoir
                version: user.password_key_version //TODO a revoir
            });
            if (mdp != pwd) {
                return false;
            }
            return true;
        }
        catch {
            return false;
        }
    }
    disconnect() { }
}
exports.AuthentificationService = AuthentificationService;
exports.default = new AuthentificationService(new encryption_service_1.EncryptionService(new dbKey_service_1.DatabaseKeyProvider));
