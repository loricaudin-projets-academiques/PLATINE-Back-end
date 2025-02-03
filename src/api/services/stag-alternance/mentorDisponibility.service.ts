import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Mentor_Disponibility } from "@prisma/client"
import logger from "@/utils/logger"

export class MentorDisponibilityService {
    async findById(id: string): Promise<Mentor_Disponibility | null> {
        if (!checkStringNotEmpty(id)) return null
        return await prisma.mentor_Disponibility.findUnique({
            where: { mentor_disponibility_id: id },
            include: {
                created_by: true,
                defense_range: true
            }
        })
    }

    async findByDefenseRangeId(defenseRangeId: string): Promise<Mentor_Disponibility[]> {
        if (!checkStringNotEmpty(defenseRangeId)) return []
        return await prisma.mentor_Disponibility.findMany({
            where: { defense_range_id: defenseRangeId },
            include: {
                created_by: true
            }
        })
    }

    async create(mentorDisponibility: Prisma.Mentor_DisponibilityUncheckedCreateInput): Promise<boolean> {
        try {
            await prisma.mentor_Disponibility.create({ data: mentorDisponibility })
            logger.info('Mentor disponibility created successfully')
            return true
        } catch (error) {
            logger.error('Failed to create mentor disponibility', { error })
            return false
        }
    }

    async update(id: string, date: Date): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.mentor_Disponibility.update({
                where: { mentor_disponibility_id: id },
                data: { date }
            })
            return true
        } catch (error) {
            logger.error('Failed to update mentor disponibility', { error })
            return false
        }
    }

    async delete(id: string): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.mentor_Disponibility.delete({
                where: { mentor_disponibility_id: id }
            })
            logger.info('Mentor disponibility deleted successfully')
            return true
        } catch (error) {
            logger.error('Failed to delete mentor disponibility', { error })
            return false
        }
    }

    async findByDateRange(startDate: Date, endDate: Date): Promise<Mentor_Disponibility[]> {
        return await prisma.mentor_Disponibility.findMany({
            where: {
                AND: [
                    { date: { gte: startDate } },
                    { date: { lte: endDate } }
                ]
            },
            include: {
                created_by: true,
                defense_range: true
            }
        })
    }
}

export default new MentorDisponibilityService()