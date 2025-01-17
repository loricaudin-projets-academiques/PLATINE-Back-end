import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Defense_user_type, Prisma, User_defense } from "@prisma/client"
import logger from "@/utils/logger"

export class UserDefenseService {
    async findById(id: string): Promise<User_defense | null> {
        if (!checkStringNotEmpty(id)) return null
        return await prisma.user_defense.findUnique({
            where: { id_user_defense: id },
            include: {
                defense: true,
                user: true
            }
        })
    }

    async create(userDefense: Prisma.User_defenseUncheckedCreateInput): Promise<boolean> {
        try {
            await prisma.user_defense.create({ data: userDefense })
            logger.info('User defense created successfully')
            return true
        } catch (error) {
            logger.error('Failed to create user defense', { error })
            return false
        }
    }

    async update(id: string, data: Partial<User_defense>): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.user_defense.update({
                where: { id_user_defense: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            })
            return true
        } catch (error) {
            logger.error('Failed to update user defense', { error })
            return false
        }
    }

    async delete(id: string): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.user_defense.delete({
                where: { id_user_defense: id }
            })
            logger.info('User defense deleted successfully')
            return true
        } catch (error) {
            logger.error('Failed to delete user defense', { error })
            return false
        }
    }

    async findByDefenseId(defenseId: string): Promise<User_defense[]> {
        if (!checkStringNotEmpty(defenseId)) return []
        return await prisma.user_defense.findMany({
            where: { defense_id: defenseId },
            include: {
                user: true
            }
        })
    }

    async findByUserId(userId: string): Promise<User_defense[]> {
        if (!checkStringNotEmpty(userId)) return []
        return await prisma.user_defense.findMany({
            where: { user_id: userId },
            include: {
                defense: true
            }
        })
    }

    async findByType(type: Defense_user_type): Promise<User_defense[]> {
        return await prisma.user_defense.findMany({
            where: { type },
            include: {
                defense: true,
                user: true
            }
        })
    }
}

export default new UserDefenseService()