"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobService = void 0;
const prisma_1 = __importDefault(require("@/libs/prisma"));
const check_1 = require("@/utils/check");
const logger_1 = __importDefault(require("@/utils/logger"));
class JobService {
    async findJobById(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return null;
        return await prisma_1.default.job.findUnique({
            where: { id_job: id },
            include: {
                user: true,
                company: true,
                job_offer: true,
                tutor: true,
                defenses: true
            }
        });
    }
    async createJob(jobData) {
        try {
            await prisma_1.default.job.create({ data: jobData });
            logger_1.default.info('Job created successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create job', { error });
            return false;
        }
    }
    async updateJob(id, jobData) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            const updated = await prisma_1.default.job.update({
                where: { id_job: id },
                data: {
                    ...jobData,
                    updated_date: new Date()
                }
            });
            return !!updated;
        }
        catch (error) {
            logger_1.default.error('Failed to update job', { error });
            return false;
        }
    }
    async createJobOffer(offerData) {
        try {
            await prisma_1.default.job_offer.create({ data: offerData });
            logger_1.default.info('Job offer created successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create job offer', { error });
            return false;
        }
    }
    async findJobOffersByCompany(companyId) {
        if (!(0, check_1.checkStringNotEmpty)(companyId))
            return [];
        return await prisma_1.default.job_offer.findMany({
            where: { company_id: companyId },
            include: {
                company: true,
                applications: true,
                jobs: true
            }
        });
    }
    async createApplication(applicationData) {
        try {
            await prisma_1.default.application.create({ data: applicationData });
            logger_1.default.info('Application created successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create application', { error });
            return false;
        }
    }
    async updateApplicationStatus(id, status) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.application.update({
                where: { id_application: id },
                data: {
                    status,
                    updated_date: new Date()
                }
            });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to update application status', { error });
            return false;
        }
    }
    async createDefense(defenseData) {
        try {
            await prisma_1.default.defense.create({ data: defenseData });
            logger_1.default.info('Defense created successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create defense', { error });
            return false;
        }
    }
    async addUserToDefense(userDefenseData) {
        try {
            await prisma_1.default.user_defense.create({ data: userDefenseData });
            logger_1.default.info('User added to defense successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to add user to defense', { error });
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
    async findApplicationsByUser(userId) {
        if (!(0, check_1.checkStringNotEmpty)(userId))
            return [];
        return await prisma_1.default.application.findMany({
            where: { user_id: userId },
            include: {
                job_offer: true
            }
        });
    }
    async findJobsByTutor(tutorId) {
        if (!(0, check_1.checkStringNotEmpty)(tutorId))
            return [];
        return await prisma_1.default.job.findMany({
            where: { tutor_id: tutorId },
            include: {
                user: true,
                company: true,
                job_offer: true
            }
        });
    }
}
exports.JobService = JobService;
exports.default = new JobService();
