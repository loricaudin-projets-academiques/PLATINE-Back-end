import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Job_offer, Offer_type } from "@prisma/client"
import logger from "@/utils/logger"

export class JobOfferService {

    async findAll(): Promise<Job_offer[]> {
        return await prisma.job_offer.findMany({
            include: {
                company: true,
            }
        })
    }

    async findById(id: string): Promise<Job_offer | null> {
        if (!checkStringNotEmpty(id)) return null
        return await prisma.job_offer.findUnique({
            where: { id_job_offer: id },
            include: {
                company: true,
            }
        })
    }

    async findByCompanyId(companyId: string): Promise<Job_offer[]> {
        if (!checkStringNotEmpty(companyId)) return []
        return await prisma.job_offer.findMany({
            where: { company_id: companyId },
            include: {
                applications: true,
                jobs: true
            }
        })
    }

    async create(jobOffer: Prisma.Job_offerUncheckedCreateInput): Promise<string | null> {
        try {
            var newJobOffer = await prisma.job_offer.create({ data: jobOffer })
            logger.info('Job offer created successfully')
            return newJobOffer.id_job_offer
        } catch (error) {
            console.log("error", error)
            logger.error('Failed to create job offer', { error })
            return null
        }
    }

    async update(id: string, data: Partial<Job_offer>): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.job_offer.update({
                where: { id_job_offer: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            })
            return true
        } catch (error) {
            logger.error('Failed to update job offer', { error })
            return false
        }
    }

    async delete(id: string): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.job_offer.delete({
                where: { id_job_offer: id }
            })
            logger.info('Job offer deleted successfully')
            return true
        } catch (error) {
            logger.error('Failed to delete job offer', { error })
            return false
        }
    }

    async findByTags(tags: string[]): Promise<Job_offer[]> {
        return await prisma.job_offer.findMany({
            where: {
                tags: {
                    hasEvery: tags
                }
            },
            include: {
                company: true
            }
        })
    }

    async findByType(type: Offer_type): Promise<Job_offer[]> {
        return await prisma.job_offer.findMany({
            where: { type },
            include: {
                company: true,
                applications: true
            }
        })
    }

    async findByDateRange(startDate: Date, endDate: Date): Promise<Job_offer[]> {
        return await prisma.job_offer.findMany({
            where: {
                AND: [
                    { start_date: { gte: startDate } },
                    { end_date: { lte: endDate } }
                ]
            },
            include: {
                company: true
            }
        })
    }

    async findActiveOffers(): Promise<Job_offer[]> {
        return await prisma.job_offer.findMany({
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
        })
    }
}

export default new JobOfferService()