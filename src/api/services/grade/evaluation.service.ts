import {EncryptionService} from '@/utils/encryption/encryption.service';
import logger from '@/utils/logger';
import prisma from '@/libs/prisma';

export class EvaluationService {

    async findAll(): Promise<any[]> {
        try {
            const evaluations = await prisma.evaluation.findMany();
            return evaluations;
        } catch (error) {
            logger.error('Error finding evaluations:', error);
            return [];
        }
    }

    async findById(id: string): Promise<any> {
        if (!id) {
            return null;
        }

        try {
            const evaluation = await prisma.evaluation.findUnique({
                where: { id_evaluation: id }
            });

            return evaluation;
        } catch (error) {
            logger.error('Error finding evaluation by id:', {error, id});
            return null;
        }
    }

    async findByModuleId(moduleId: string): Promise<any[]> {
        if (!moduleId) {
            return [];
        }

        try {
            const evaluations = await prisma.evaluation.findMany({
                where: { module_id: moduleId }
            });

            return evaluations;
        } catch (error) {
            logger.error('Error finding evaluations by module id:', { error, moduleId });
            return [];
        }
    }
}