import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Defense_Range } from "@prisma/client"
import logger from "@/utils/logger"

export class DefenseRangeService {
    async findById(id: string): Promise<Defense_Range | null> {
        if (!checkStringNotEmpty(id)) return null
        return await prisma.defense_Range.findUnique({
            where: { defense_range_id: id },
            include: {
                job: true,
                tutor_disponibilities: true,
                mentor_disponibilities: true
            }
        })
    }

    async findByJobId(jobId: string) {
        if (!checkStringNotEmpty(jobId)) return []
        return await prisma.defense_Range.findMany({
            where: { job_id: jobId },
            include: {
                tutor_disponibilities: true,
                mentor_disponibilities: true
            }
        })
    }

    async create(defenseRange: Prisma.Defense_RangeUncheckedCreateInput): Promise<boolean> {
        try {
            await prisma.defense_Range.create({ data: defenseRange })
            logger.info('Defense range created successfully')
            return true
        } catch (error) {
            console.log(error)
            logger.error('Failed to create defense range', { error })
            return false
        }
    }

    async update(id: string, data: Partial<Defense_Range>): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.defense_Range.update({
                where: { defense_range_id: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            })
            return true
        } catch (error) {
            logger.error('Failed to update defense range', { error })
            return false
        }
    }

    async delete(id: string): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.defense_Range.delete({
                where: { defense_range_id: id }
            })
            logger.info('Defense range deleted successfully')
            return true
        } catch (error) {
            logger.error('Failed to delete defense range', { error })
            return false
        }
    }
}

export default new DefenseRangeService()