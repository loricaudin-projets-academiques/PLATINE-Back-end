"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SummaryService = void 0;
const prisma_1 = __importDefault(require("@/libs/prisma"));
const logger_1 = __importDefault(require("@/utils/logger"));
class SummaryService {
    async create(summary) {
        try {
            await prisma_1.default.summary.create({ data: summary });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create summary', { error });
            return false;
        }
    }
    async findBySemesterId(semesterId) {
        return await prisma_1.default.summary.findFirst({
            where: { semester_id: semesterId }
        });
    }
}
exports.SummaryService = SummaryService;
exports.default = new SummaryService();
