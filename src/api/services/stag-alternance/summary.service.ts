import prisma from "@/libs/prisma"
import { Prisma, Summary } from "@prisma/client"
import logger from "@/utils/logger"

export class SummaryService {
    async create(summary: Prisma.SummaryUncheckedCreateInput): Promise<boolean> {
        try {
            await prisma.summary.create({ data: summary })
            return true
        } catch (error) {
            logger.error('Failed to create summary', { error })
            return false
        }
    }

    async findBySemesterId(semesterId: string): Promise<Summary | null> {
        return await prisma.summary.findFirst({
            where: { semester_id: semesterId }
        })
    }
}

export default new SummaryService()