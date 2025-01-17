import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Company } from "@prisma/client"
import logger from "@/utils/logger"

export class CompanyService {

    async findAll(): Promise<Company[]> {
        return await prisma.company.findMany({
            include: {
                job_offers: true,
                jobs: true
            }
        })
    }

    async findById(id: string): Promise<Company | null> {
        if (!checkStringNotEmpty(id)) return null
        return await prisma.company.findUnique({
            where: { id_company: id },
            include: {
                company_admin: {
                    select: {
                        identifier: true,
                        id_user: true,
                        univ_email: true,
                        first_name: true,
                        last_name: true,
                    }
                },
                job_offers: true,
                jobs: true
            }
        })
    }

    async findByAdminId(adminId: string): Promise<Company[]> {
        if (!checkStringNotEmpty(adminId)) return []
        return await prisma.company.findMany({
            where: { company_admin_id: adminId },
            include: {
                job_offers: true,
                jobs: true
            }
        })
    }

    async create(company: Prisma.CompanyUncheckedCreateInput): Promise<string | null> {
        try {
            var newCompany = await prisma.company.create({ data: company })
            logger.info('Company created successfully')
            return newCompany.id_company
        } catch (error) {
            logger.error('Failed to create company', { error })
            return null
        }
    }

    async update(id: string, data: Partial<Company>): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.company.update({
                where: { id_company: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            })
            return true
        } catch (error) {
            logger.error('Failed to update company', { error })
            return false
        }
    }

    async delete(id: string): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.company.delete({
                where: { id_company: id }
            })
            logger.info('Company deleted successfully')
            return true
        } catch (error) {
            logger.error('Failed to delete company', { error })
            return false
        }
    }

    async findByEmail(email: string): Promise<Company | null> {
        if (!checkStringNotEmpty(email)) return null
        return await prisma.company.findFirst({
            where: { email },
            include: {
                company_admin: true,
                job_offers: true
            }
        })
    }

    async findByNafCode(nafCode: string): Promise<Company[]> {
        if (!checkStringNotEmpty(nafCode)) return []
        return await prisma.company.findMany({
            where: { naf_code: nafCode },
            include: {
                job_offers: true
            }
        })
    }
    async blackListCompany(id: string): Promise<boolean>{
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.company.update({
                where: { id_company: id },
                data: {
                    blacklisted: true
                }
            })
            return true
        } catch (error) {
            logger.error('Failed to update company', { error })
            return false
        }
    }

    async unblackListCompany(id: string): Promise<boolean>{
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.company.update({
                where: { id_company: id },
                data: {
                    blacklisted: false
                }
            })
            return true
        } catch (error) {
            logger.error('Failed to update company', { error })
            return false
        }
    }
}

export default new CompanyService()