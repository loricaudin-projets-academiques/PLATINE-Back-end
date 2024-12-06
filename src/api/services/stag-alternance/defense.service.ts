import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Defense, User_defense, Defense_user_type } from "@prisma/client"
import logger from "@/utils/logger"

export class DefenseService {
    async findById(id: string): Promise<Defense | null> {
        if (!checkStringNotEmpty(id)) return null
        return await prisma.defense.findUnique({
            where: { id_defense: id },
            include: {
                job: true,
                user_defenses: {
                    include: {
                        user: true
                    }
                }
            }
        })
    }

    async create(defense: Prisma.DefenseUncheckedCreateInput): Promise<boolean> {
        try {
            await prisma.defense.create({ data: defense })
            logger.info('Defense created successfully')
            return true
        } catch (error) {
            logger.error('Failed to create defense', { error })
            return false
        }
    }

    async update(id: string, data: Partial<Defense>): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.defense.update({
                where: { id_defense: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            })
            return true
        } catch (error) {
            logger.error('Failed to update defense', { error })
            return false
        }
    }

    async delete(id: string): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.defense.delete({
                where: { id_defense: id }
            })
            logger.info('Defense deleted successfully')
            return true
        } catch (error) {
            logger.error('Failed to delete defense', { error })
            return false
        }
    }

    async addUserDefense(userDefense: Prisma.User_defenseUncheckedCreateInput): Promise<boolean> {
        try {
            await prisma.user_defense.create({ data: userDefense })
            logger.info('User defense created successfully')
            return true
        } catch (error) {
            logger.error('Failed to create user defense', { error })
            return false
        }
    }

    async removeUserDefense(id: string): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.user_defense.delete({
                where: { id_user_defense: id }
            })
            logger.info('User defense removed successfully')
            return true
        } catch (error) {
            logger.error('Failed to remove user defense', { error })
            return false
        }
    }

    async findDefensesByJob(jobId: string): Promise<Defense[]> {
        if (!checkStringNotEmpty(jobId)) return []
        return await prisma.defense.findMany({
            where: { job_id: jobId },
            include: {
                user_defenses: {
                    include: {
                        user: true
                    }
                }
            }
        })
    }

    async findDefensesByUser(userId: string): Promise<User_defense[]> {
        if (!checkStringNotEmpty(userId)) return []
        return await prisma.user_defense.findMany({
            where: { user_id: userId },
            include: {
                defense: true
            }
        })
    }

    async updateUserDefenseType(id: string, type: Defense_user_type): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.user_defense.update({
                where: { id_user_defense: id },
                data: {
                    type,
                    updated_date: new Date()
                }
            })
            return true
        } catch (error) {
            logger.error('Failed to update user defense type', { error })
            return false
        }
    }
}

export default new DefenseService()