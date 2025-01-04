"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const prisma_1 = __importDefault(require("@/libs/prisma"));
const logger_1 = __importDefault(require("@/utils/logger"));
class NotificationService {
    async create(notification) {
        try {
            await prisma_1.default.notification.create({ data: notification });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create notification', { error });
            return false;
        }
    }
    async findByUserId(userId) {
        return await prisma_1.default.notification.findMany({
            where: { user_id: userId },
            orderBy: {
                created_date: 'desc'
            }
        });
    }
    async updateStatus(id, status) {
        try {
            await prisma_1.default.notification.update({
                where: { id_notification: id },
                data: {
                    status,
                    updated_date: new Date()
                }
            });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to update notification status', { error });
            return false;
        }
    }
}
exports.NotificationService = NotificationService;
exports.default = new NotificationService();
