import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import logger from "@/utils/logger"
import { Prisma, Absence } from "@prisma/client"

export class AbsenceService {
    async findAll(): Promise<Absence[]> {
        return await prisma.absence.findMany({})
    }

    async findById(id: string): Promise<Absence | null> {
        if (!checkStringNotEmpty(id)) return null
        return await prisma.absence.findUnique({
            where: { id_absence: id },
        })
    }

    async create(absence: Prisma.AbsenceCreateInput): Promise<string | null> {
        try {
            var newAbsence = await prisma.absence.create({ data: absence })
            logger.info('Absence created successfully')
            return newAbsence.id_absence
        } catch (error) {
            console.log("error", error)
            logger.error('Failed to create absence', { error })
            return null
        }
    }

    async update(id: string, data: Partial<Absence>): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.absence.update({
                where: { id_absence: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            })
            return true
        } catch (error) {
            logger.error('Failed to update absence', { error })
            return false
        }
    }

    async delete(id: string): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.absence.delete({
                where: { id_absence: id }
            })
            logger.info('Absence deleted successfully')
            return true
        } catch (error) {
            logger.error('Failed to delete absence', { error })
            return false
        }
    }
}

export default new AbsenceService()