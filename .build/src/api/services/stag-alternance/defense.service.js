"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DefenseService = void 0;
const prisma_1 = __importDefault(require("@/libs/prisma"));
const check_1 = require("@/utils/check");
const logger_1 = __importDefault(require("@/utils/logger"));
class DefenseService {
    async findById(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return null;
        return await prisma_1.default.defense.findUnique({
            where: { id_defense: id },
            include: {
                job: true,
                user_defenses: {
                    include: {
                        user: true
                    }
                }
            }
        });
    }
    async create(defense) {
        try {
            await prisma_1.default.defense.create({ data: defense });
            logger_1.default.info('Defense created successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create defense', { error });
            return false;
        }
    }
    async update(id, data) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.defense.update({
                where: { id_defense: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to update defense', { error });
            return false;
        }
    }
    async delete(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.defense.delete({
                where: { id_defense: id }
            });
            logger_1.default.info('Defense deleted successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to delete defense', { error });
            return false;
        }
    }
    async addUserDefense(userDefense) {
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
    async removeUserDefense(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.user_defense.delete({
                where: { id_user_defense: id }
            });
            logger_1.default.info('User defense removed successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to remove user defense', { error });
            return false;
        }
    }
    async findDefensesByJob(jobId) {
        if (!(0, check_1.checkStringNotEmpty)(jobId))
            return [];
        return await prisma_1.default.defense.findMany({
            where: { job_id: jobId },
            include: {
                user_defenses: {
                    include: {
                        user: true
                    }
                }
            }
        });
    }
    async findDefensesByUser(userId) {
        if (!(0, check_1.checkStringNotEmpty)(userId))
            return [];
        return await prisma_1.default.user_defense.findMany({
            where: { user_id: userId },
            include: {
                defense: true
            }
        });
    }
    async updateUserDefenseType(id, type) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.user_defense.update({
                where: { id_user_defense: id },
                data: {
                    type,
                    updated_date: new Date()
                }
            });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to update user defense type', { error });
            return false;
        }
    }
}
exports.DefenseService = DefenseService;
exports.default = new DefenseService();
