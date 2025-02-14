import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import logger from "@/utils/logger"
import { Prisma, Absence, Justification } from "@prisma/client"

export class AbsenceService {
    async findAll(): Promise<Absence[]> {
        return await prisma.absence.findMany({
            include: {
                lesson: {
                    include: {
                        module: true,
                        class: true
                    }
                },
                justifications: true,
                user: {
                    include: {
                        group: {
                            include: {
                                class: {
                                    include: {
                                        semester:true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        })
    }

    async findById(id: string): Promise<Absence | null> {
        if (!checkStringNotEmpty(id)) return null
        return await prisma.absence.findUnique({
            where: { id_absence: id },
        })
    }

    async findByUserId(id: string, semester_number:string): Promise<Absence[]> {
        if (!checkStringNotEmpty(id)) return null
        return await prisma.absence.findMany({
            where: {
                user_id: id,
                lesson: {
                    class:{
                        semester:{
                            semester_number: semester_number
                        }
                    }
                }
            },
            include: {
                lesson: {
                    include: {
                        module: true,
                        class: true
                    }
                },
                justifications: true,
            }
        })
    }

    async create(absence: Prisma.AbsenceUncheckedCreateInput): Promise<string | null> {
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

    async addJustificatif(justificatif: Prisma.JustificationCreateInput): Promise<string | null> {
        try {
            var newJustificatif = await prisma.justification.create({ data: justificatif })
            logger.info('Justificatif created successfully')
            return newJustificatif.id_justification;
        } catch (error) {
            console.log("error", error)
            logger.error('Failed to create justificatif', { error })
            return null
        }
    }

    async updateJustificatif(id_justification: string, data: Partial<Justification>){
        try {
            console.log(data);
            await prisma.justification.update({
                where: { id_justification: id_justification },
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
}

export default new AbsenceService()