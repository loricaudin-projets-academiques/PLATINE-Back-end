import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Tutor, User } from "@prisma/client"
import logger from "@/utils/logger"

export type TutorWithUser = Tutor & {
    user: User;
};

export class TutorService {
    async findById(id: string): Promise<TutorWithUser | null> {
        if (!checkStringNotEmpty(id)) return null;
        
        try {
            const tutor = await prisma.tutor.findUnique({
                where: { id_tutor: id },
                include: {
                    user: true,
                    jobs: true
                }
            });

            return tutor as TutorWithUser;
        } catch (error) {
            logger.error('Error finding tutor by id:', { error, id });
            return null;
        }
    }

    async findByUserId(userId: string): Promise<Tutor | null> {
        if (!checkStringNotEmpty(userId)) return null
        return await prisma.tutor.findFirst({
            where: { user_id: userId },
            include: {
                jobs: true
            }
        })
    }

    async create(tutor: Prisma.TutorUncheckedCreateInput): Promise<boolean> {
        try {
            await prisma.tutor.create({ data: tutor })
            logger.info('Tutor created successfully')
            return true
        } catch (error) {
            logger.error('Failed to create tutor', { error })
            return false
        }
    }

    async update(id: string, data: Partial<Tutor>): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.tutor.update({
                where: { id_tutor: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            })
            return true
        } catch (error) {
            logger.error('Failed to update tutor', { error })
            return false
        }
    }

    async delete(id: string): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.tutor.delete({
                where: { id_tutor: id }
            })
            logger.info('Tutor deleted successfully')
            return true
        } catch (error) {
            logger.error('Failed to delete tutor', { error })
            return false
        }
    }

    async findByLocationPreference(location: string): Promise<Tutor[]> {
        return await prisma.tutor.findMany({
            where: {
                location_preferences: {
                    has: location
                }
            },
            include: {
                user: true
            }
        })
    }

    async findAvailableTutors(maxStudents: number): Promise<Tutor[]> {
        return await prisma.tutor.findMany({
            where: {
                max_students_preference: {
                    gte: maxStudents
                }
            },
            include: {
                user: true,
                jobs: true
            }
        })
    }
}

export default new TutorService()