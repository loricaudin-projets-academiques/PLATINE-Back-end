import { checkStringNotEmpty } from '@/utils/check';
import prisma from '@/libs/prisma';
import logger from '@/utils/logger';

export class ModuleService {

    async findByUserIdWithEvaluationCount(userId: string): Promise<any[]> {
        if (!checkStringNotEmpty(userId)) {
            return [];
        }

        try {
            const userModules = await prisma.user_module.findMany({
                where: { user_id: userId },
                include: {
                    module: {
                        include: {
                            evaluations: true
                        }
                    }
                }
            });

            const modules = userModules.map(userModule => ({
                ...userModule.module,
                evaluationCount: userModule.module.evaluations.length
            }));

            return modules;
        } catch (error) {
            logger.error('Error finding modules with evaluation count by user id:', { error, userId });
            return [];
        }
    }

    async findAll() {
        return await prisma.module.findMany();
    }

    async findById(id: string) {
        if (!checkStringNotEmpty(id)) {
            return null;
        }

        return await prisma.module.findUnique({
            where: { id_module: id }
        });
    }
}