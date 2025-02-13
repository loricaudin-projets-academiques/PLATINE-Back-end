import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Defense, User_defense, Defense_user_type, Defense_Range } from "@prisma/client"
import logger from "@/utils/logger"
import { DefenseRangeService } from "./defenseRange.service"

export class DefenseService {
    constructor(private defenseRangeService: DefenseRangeService) { }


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

    async create(defenseData: Prisma.DefenseUncheckedCreateInput): Promise<boolean> {
        try {
            // Log des données entrantes
            logger.info('Creating defense with data:', defenseData);

            // Vérifier l'existence du job
            const job = await prisma.job.findUnique({
                where: { id_job: defenseData.job_id }
            });

            if (!job) {
                logger.error('Job not found');
                return false;
            }
            logger.info('Job found:', job);

            // Vérifier l'existence du defense range avec plus de détails
            const defenseRange = await prisma.defense_Range.findFirst({
                where: {
                    job_id: defenseData.job_id
                }
            });

            if (!defenseRange) {
                logger.error('Defense range not found for job:', defenseData.job_id);
                return false;
            }
            logger.info('Defense range found:', defenseRange);

            // Vérifier les relations users
            const [tutor, candidate] = await Promise.all([
                prisma.user.findUnique({ where: { id_user: defenseData.tutor_id } }),
                prisma.user.findUnique({ where: { id_user: defenseData.candid_id } })
            ]);

            if (!tutor || !candidate) {
                logger.error('Tutor or candidate not found');
                return false;
            }

            // Créer l'objet defense avec les champs optionnels gérés correctement
            const defenseToCreate = {
                ...defenseData,
                created_by_user_id: defenseData.created_by_user_id || null,
                updated_by_user_id: defenseData.updated_by_user_id || null
            };

            // Créer la défense
            const defense = await prisma.defense.create({
                data: defenseToCreate
            });

            logger.info('Defense created successfully:', defense);
            return true;

        } catch (error) {
            // Log détaillé de l'erreur
            logger.error('Failed to create defense:', {
                error: error instanceof Error ? {
                    message: error.message,
                    stack: error.stack,
                    name: error.name
                } : error,
                data: defenseData
            });
            return false;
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
