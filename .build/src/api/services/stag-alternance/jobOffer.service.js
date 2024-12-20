"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobOfferService = void 0;
const prisma_1 = __importDefault(require("@/libs/prisma"));
const check_1 = require("@/utils/check");
const logger_1 = __importDefault(require("@/utils/logger"));
class JobOfferService {
    async findById(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return null;
        return await prisma_1.default.job_offer.findUnique({
            where: { id_job_offer: id },
            include: {
                company: true,
                applications: true,
                jobs: true
            }
        });
    }
    async findByCompanyId(companyId) {
        if (!(0, check_1.checkStringNotEmpty)(companyId))
            return [];
        return await prisma_1.default.job_offer.findMany({
            where: { company_id: companyId },
            include: {
                applications: true,
                jobs: true
            }
        });
    }
    async create(jobOffer) {
        try {
            await prisma_1.default.job_offer.create({ data: jobOffer });
            logger_1.default.info('Job offer created successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create job offer', { error });
            return false;
        }
    }
    async update(id, data) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.job_offer.update({
                where: { id_job_offer: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to update job offer', { error });
            return false;
        }
    }
    async delete(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.job_offer.delete({
                where: { id_job_offer: id }
            });
            logger_1.default.info('Job offer deleted successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to delete job offer', { error });
            return false;
        }
    }
    async findByTags(tags) {
        return await prisma_1.default.job_offer.findMany({
            where: {
                tags: {
                    hasEvery: tags
                }
            },
            include: {
                company: true
            }
        });
    }
    async findByType(type) {
        return await prisma_1.default.job_offer.findMany({
            where: { type },
            include: {
                company: true,
                applications: true
            }
        });
    }
    async findByDateRange(startDate, endDate) {
        return await prisma_1.default.job_offer.findMany({
            where: {
                AND: [
                    { start_date: { gte: startDate } },
                    { end_date: { lte: endDate } }
                ]
            },
            include: {
                company: true
            }
        });
    }
    async findActiveOffers() {
        return await prisma_1.default.job_offer.findMany({
            where: {
                AND: [
                    { status: 'ACTIVE' },
                    { end_date: { gt: new Date() } }
                ]
            },
            include: {
                company: true,
                applications: true
            }
        });
    }
}
exports.JobOfferService = JobOfferService;
exports.default = new JobOfferService();
