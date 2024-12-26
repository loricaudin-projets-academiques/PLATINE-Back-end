"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CandidateInfoService = void 0;
const prisma_1 = __importDefault(require("@/libs/prisma"));
const check_1 = require("@/utils/check");
const logger_1 = __importDefault(require("@/utils/logger"));
class CandidateInfoService {
    async findById(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return null;
        return await prisma_1.default.candidate_info.findUnique({
            where: { id_candidate_info: id },
            include: {
                user: true
            }
        });
    }
    async findByUserId(userId) {
        if (!(0, check_1.checkStringNotEmpty)(userId))
            return null;
        return await prisma_1.default.candidate_info.findFirst({
            where: { user_id: userId }
        });
    }
    async create(candidateInfo) {
        try {
            await prisma_1.default.candidate_info.create({ data: candidateInfo });
            logger_1.default.info('Candidate info created successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create candidate info', { error });
            return false;
        }
    }
    async update(id, data) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.candidate_info.update({
                where: { id_candidate_info: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to update candidate info', { error });
            return false;
        }
    }
    async delete(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.candidate_info.delete({
                where: { id_candidate_info: id }
            });
            logger_1.default.info('Candidate info deleted successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to delete candidate info', { error });
            return false;
        }
    }
    async updateCV(id, cvPath) {
        if (!(0, check_1.checkStringNotEmpty)(id) || !(0, check_1.checkStringNotEmpty)(cvPath))
            return false;
        try {
            await prisma_1.default.candidate_info.update({
                where: { id_candidate_info: id },
                data: {
                    cv: cvPath,
                    updated_date: new Date()
                }
            });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to update CV', { error });
            return false;
        }
    }
}
exports.CandidateInfoService = CandidateInfoService;
exports.default = new CandidateInfoService();
