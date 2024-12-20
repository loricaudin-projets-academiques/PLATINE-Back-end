"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailReceiverService = void 0;
const prisma_1 = __importDefault(require("@/libs/prisma"));
const logger_1 = __importDefault(require("@/utils/logger"));
class MailReceiverService {
    async create(mailReceiver) {
        try {
            await prisma_1.default.mail_receiver.create({ data: mailReceiver });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create mail receiver', { error });
            return false;
        }
    }
    async findByMailId(mailId) {
        return await prisma_1.default.mail_receiver.findMany({
            where: { mail_id: mailId },
            include: {
                user: true,
                mail_receiver_interactions: true
            }
        });
    }
    async addInteraction(interaction) {
        try {
            await prisma_1.default.mail_receiver_interaction.create({ data: interaction });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create interaction', { error });
            return false;
        }
    }
}
exports.MailReceiverService = MailReceiverService;
exports.default = new MailReceiverService();
