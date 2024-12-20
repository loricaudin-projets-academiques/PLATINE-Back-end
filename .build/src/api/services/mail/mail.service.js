"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailService = void 0;
const prisma_1 = __importDefault(require("@/libs/prisma"));
const check_1 = require("@/utils/check");
const logger_1 = __importDefault(require("@/utils/logger"));
class MailService {
    async findById(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return null;
        return await prisma_1.default.mail.findUnique({
            where: { id_mail: id },
            include: {
                sender: true,
                receiver: true,
                parent_mail: true,
                event: true,
                mail_receivers: {
                    include: {
                        mail_receiver_interactions: true
                    }
                },
                child_mails: true
            }
        });
    }
    async create(mail) {
        try {
            await prisma_1.default.mail.create({ data: mail });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create mail', { error });
            return false;
        }
    }
    async findBySenderId(senderId) {
        return await prisma_1.default.mail.findMany({
            where: { sender_id: senderId },
            include: {
                mail_receivers: true,
                event: true
            }
        });
    }
    async findByReceiverId(receiverId) {
        return await prisma_1.default.mail.findMany({
            where: { receiver_id: receiverId },
            include: {
                sender: true,
                event: true
            }
        });
    }
    async findByEventId(eventId) {
        return await prisma_1.default.mail.findMany({
            where: { event_id: eventId },
            include: {
                sender: true,
                receiver: true
            }
        });
    }
    async getMailThread(parentMailId) {
        return await prisma_1.default.mail.findMany({
            where: { parent_mail_id: parentMailId },
            include: {
                sender: true,
                receiver: true,
                mail_receivers: true
            },
            orderBy: {
                created_date: 'asc'
            }
        });
    }
}
exports.MailService = MailService;
exports.default = new MailService();
