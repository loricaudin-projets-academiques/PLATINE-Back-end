"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompanyService = void 0;
const prisma_1 = __importDefault(require("@/libs/prisma"));
const check_1 = require("@/utils/check");
const logger_1 = __importDefault(require("@/utils/logger"));
class CompanyService {
    async findById(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return null;
        return await prisma_1.default.company.findUnique({
            where: { id_company: id },
            include: {
                company_admin: true,
                job_offers: true,
                jobs: true
            }
        });
    }
    async findByAdminId(adminId) {
        if (!(0, check_1.checkStringNotEmpty)(adminId))
            return [];
        return await prisma_1.default.company.findMany({
            where: { company_admin_id: adminId },
            include: {
                job_offers: true,
                jobs: true
            }
        });
    }
    async create(company) {
        try {
            await prisma_1.default.company.create({ data: company });
            logger_1.default.info('Company created successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create company', { error });
            return false;
        }
    }
    async update(id, data) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.company.update({
                where: { id_company: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to update company', { error });
            return false;
        }
    }
    async delete(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.company.delete({
                where: { id_company: id }
            });
            logger_1.default.info('Company deleted successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to delete company', { error });
            return false;
        }
    }
    async findByEmail(email) {
        if (!(0, check_1.checkStringNotEmpty)(email))
            return null;
        return await prisma_1.default.company.findFirst({
            where: { email },
            include: {
                company_admin: true,
                job_offers: true
            }
        });
    }
    async findByNafCode(nafCode) {
        if (!(0, check_1.checkStringNotEmpty)(nafCode))
            return [];
        return await prisma_1.default.company.findMany({
            where: { naf_code: nafCode },
            include: {
                job_offers: true
            }
        });
    }
}
exports.CompanyService = CompanyService;
exports.default = new CompanyService();
