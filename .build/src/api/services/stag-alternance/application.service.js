"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationService = void 0;
const prisma_1 = __importDefault(require("@/libs/prisma"));
const check_1 = require("@/utils/check");
const logger_1 = __importDefault(require("@/utils/logger"));
class ApplicationService {
    async findById(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return null;
        return await prisma_1.default.application.findUnique({
            where: { id_application: id },
            include: {
                user: true,
                job_offer: true
            }
        });
    }
    async findByUserId(userId) {
        if (!(0, check_1.checkStringNotEmpty)(userId))
            return [];
        return await prisma_1.default.application.findMany({
            where: { user_id: userId },
            include: {
                job_offer: true
            }
        });
    }
    async findByJobOfferId(jobOfferId) {
        if (!(0, check_1.checkStringNotEmpty)(jobOfferId))
            return [];
        return await prisma_1.default.application.findMany({
            where: { job_offer_id: jobOfferId },
            include: {
                user: true
            }
        });
    }
    async create(application) {
        try {
            await prisma_1.default.application.create({ data: application });
            logger_1.default.info('Application created successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create application', { error });
            return false;
        }
    }
    async update(id, data) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.application.update({
                where: { id_application: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to update application', { error });
            return false;
        }
    }
    async delete(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.application.delete({
                where: { id_application: id }
            });
            logger_1.default.info('Application deleted successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to delete application', { error });
            return false;
        }
    }
}
exports.ApplicationService = ApplicationService;
exports.default = new ApplicationService();
