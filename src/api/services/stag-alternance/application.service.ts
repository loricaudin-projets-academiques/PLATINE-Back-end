import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Application } from "@prisma/client"
import logger from "@/utils/logger"

export class ApplicationService {
    async findById(id: string): Promise<Application | null> {
        if (!checkStringNotEmpty(id)) return null
        return await prisma.application.findUnique({
            where: { id_application: id },
            include: {
                user: true,
                job_offer: true
            }
        })
    }

    async findByUserId(userId: string): Promise<Application[]> {
        if (!checkStringNotEmpty(userId)) return []
        return await prisma.application.findMany({
            where: { user_id: userId },
            include: {
                job_offer: true
            }
        })
    }

    async findByJobOfferId(jobOfferId: string): Promise<Application[]> {
        if (!checkStringNotEmpty(jobOfferId)) return []
        return await prisma.application.findMany({
            where: { job_offer_id: jobOfferId },
            include: {
                user: true
            }
        })
    }

    async create(application: Prisma.ApplicationCreateInput): Promise<boolean> {
        try {
            await prisma.application.create({ data: application })
            logger.info('Application created successfully')
            return true
        } catch (error) {
            logger.error('Failed to create application', { error })
            return false
        }
    }

    async update(id: string, data: Partial<Application>): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.application.update({
                where: { id_application: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            })
            return true
        } catch (error) {
            logger.error('Failed to update application', { error })
            return false
        }
    }

    async delete(id: string): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.application.delete({
                where: { id_application: id }
            })
            logger.info('Application deleted successfully')
            return true
        } catch (error) {
            logger.error('Failed to delete application', { error })
            return false
        }
    }
}

export default new ApplicationService()