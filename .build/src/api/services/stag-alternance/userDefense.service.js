"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserDefenseService = void 0;
const prisma_1 = __importDefault(require("@/libs/prisma"));
const check_1 = require("@/utils/check");
const logger_1 = __importDefault(require("@/utils/logger"));
class UserDefenseService {
    async findById(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return null;
        return await prisma_1.default.user_defense.findUnique({
            where: { id_user_defense: id },
            include: {
                defense: true,
                user: true
            }
        });
    }
    async create(userDefense) {
        try {
            await prisma_1.default.user_defense.create({ data: userDefense });
            logger_1.default.info('User defense created successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create user defense', { error });
            return false;
        }
    }
    async update(id, data) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.user_defense.update({
                where: { id_user_defense: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to update user defense', { error });
            return false;
        }
    }
    async delete(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.user_defense.delete({
                where: { id_user_defense: id }
            });
            logger_1.default.info('User defense deleted successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to delete user defense', { error });
            return false;
        }
    }
    async findByDefenseId(defenseId) {
        if (!(0, check_1.checkStringNotEmpty)(defenseId))
            return [];
        return await prisma_1.default.user_defense.findMany({
            where: { defense_id: defenseId },
            include: {
                user: true
            }
        });
    }
    async findByUserId(userId) {
        if (!(0, check_1.checkStringNotEmpty)(userId))
            return [];
        return await prisma_1.default.user_defense.findMany({
            where: { user_id: userId },
            include: {
                defense: true
            }
        });
    }
    async findByType(type) {
        return await prisma_1.default.user_defense.findMany({
            where: { type },
            include: {
                defense: true,
                user: true
            }
        });
    }
}
exports.UserDefenseService = UserDefenseService;
exports.default = new UserDefenseService();
