"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
class EnumService {
    getStatus() {
        try {
            return Object.values(client_1.status);
        }
        catch (error) {
            //todo ajout log erreur
            return [];
        }
    }
    isValidstatus(stat) {
        try {
            return Object.values(client_1.status).includes(stat);
        }
        catch (error) {
            // logger.error('Failed to validate room type', { error });
            //todo ajout log erreur
            return false;
        }
    }
}
exports.default = new EnumService();
