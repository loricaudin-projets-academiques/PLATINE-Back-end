import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Defense, User_defense, Defense_user_type, Defense_Range } from "@prisma/client"
import logger from "@/utils/logger"
import { DefenseScheduler } from "@/utils/defenseScheduler"
import { DefenseRangeService } from "./defenseRange.service"

export class DefenseService {
    constructor(private defenseRangeService: DefenseRangeService) {}
    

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


    async create(defenseData: Prisma.DefenseUncheckedCreateInput): Promise<Defense | null> {
        try {
            const defenseRange = await this.defenseRangeService.findByJobId(defenseData.job_id);

            if (!defenseRange || defenseRange.length === 0) {
                logger.error('No defense range found for job');
                return null;
            }

            if (!defenseData.date || !defenseData.duration || !defenseData.created_by_user_id) {
                logger.error('Missing required fields for defense creation');
                return null;
            }

            const createdDefense = await prisma.defense.create({
                data: {
                    ...defenseData,
                    date: new Date(defenseData.date),
                    duration: Number(defenseData.duration)
                }
            });

            logger.info('Defense created successfully', { id: createdDefense.id_defense });
            return createdDefense;
        } catch (error) {
            logger.error('Failed to create defense', { error });
            return null;
        }
    }

    async findAvailableSlot(defenseRange: Defense_Range, tutorDisponibilities: any[], mentorDisponibilities: any[]): Promise<Date | null> {
        try {
            logger.info('Searching for available slot', {
                tutorDispoCount: tutorDisponibilities.length,
                mentorDispoCount: mentorDisponibilities.length
            });

            const slot = DefenseScheduler.findDefenseSlot(
                defenseRange,
                tutorDisponibilities,
                mentorDisponibilities
            );

            if (!slot) {
                logger.warn('No available slot found');
                return null;
            }

            return slot;
        } catch (error) {
            logger.error('Error finding available slot', { error });
            return null;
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
