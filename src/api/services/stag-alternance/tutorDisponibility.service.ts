import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Tutor_Disponibility } from "@prisma/client"
import logger from "@/utils/logger"

export class TutorDisponibilityService {
    async findById(id: string): Promise<Tutor_Disponibility | null> {
        if (!checkStringNotEmpty(id)) return null
        return await prisma.tutor_Disponibility.findUnique({
            where: { tutor_disponibility_id: id },
            include: {
                created_by: true,
                defense_range: true
            }
        })
    }

    async findByDefenseRangeId(defenseRangeId: string): Promise<Tutor_Disponibility[]> {
        if (!checkStringNotEmpty(defenseRangeId)) return []
        return await prisma.tutor_Disponibility.findMany({
            where: { defense_range_id: defenseRangeId },
            include: {
                created_by: true
            }
        })
    }

    async create(tutorDisponibility: Prisma.Tutor_DisponibilityUncheckedCreateInput): Promise<boolean> {
        try {
            await prisma.tutor_Disponibility.create({ data: tutorDisponibility })
            logger.info('Tutor disponibility created successfully')
            return true
        } catch (error) {
            logger.error('Failed to create tutor disponibility', { error })
            return false
        }
    }

    async update(id: string, date: Date): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.tutor_Disponibility.update({
                where: { tutor_disponibility_id: id },
                data: { date }
            })
            return true
        } catch (error) {
            logger.error('Failed to update tutor disponibility', { error })
            return false
        }
    }

    async delete(id: string): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.tutor_Disponibility.delete({
                where: { tutor_disponibility_id: id }
            })
            logger.info('Tutor disponibility deleted successfully')
            return true
        } catch (error) {
            logger.error('Failed to delete tutor disponibility', { error })
            return false
        }
    }

    async findByDateRange(startDate: Date, endDate: Date): Promise<Tutor_Disponibility[]> {
        return await prisma.tutor_Disponibility.findMany({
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

export default new TutorDisponibilityService()