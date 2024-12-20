"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventService = void 0;
const prisma_1 = __importDefault(require("@/libs/prisma"));
const logger_1 = __importDefault(require("@/utils/logger"));
class EventService {
    async create(event) {
        try {
            await prisma_1.default.event.create({ data: event });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create event', { error });
            return false;
        }
    }
    async findById(id) {
        return await prisma_1.default.event.findUnique({
            where: { id_event: id },
            include: {
                mails: true
            }
        });
    }
}
exports.EventService = EventService;
exports.default = new EventService();
