import prisma from '@/libs/prisma';
import logger from '@/utils/logger';
import { status } from '@prisma/client';

export class ExtensionService {

    async create(extensionData: any): Promise<any> {
        if (!extensionData) {
            return null;
        }

        try {
            const newExtension = await prisma.extension_request.create({
                data: extensionData
            });

            return newExtension;
        } catch (error) {
            logger.error('Error creating extension:', { error, extensionData });
            return null;
        }
    }

    async findAll(): Promise<any[]> {
        try {
            const extensions = await prisma.extension_request.findMany({
                include: {
                    user: true,
                }
            });
            return extensions;
        } catch (error) {
            logger.error('Error finding extensions:', error);
            return [];
        }
    }

    async updateStatus(id: string, status: string): Promise<any> {
        if(!id || !status) {
            return null;
        }

        try {
            const extension = await prisma.extension_request.findUnique({
                where: { id_extension_request: id }
            });


            // update evalation
            
            if (status === 'validated') {
                const evaluation = await prisma.evaluation.findUnique({
                    where: { id_evaluation: extension.evaluation_id }
                });

                if (evaluation) {
                    const newDeadLine = new Date(evaluation.grade_deadline);
                    newDeadLine.setDate(newDeadLine.getDate() + extension.extension);

                    await prisma.evaluation.update({
                        where: { id_evaluation: extension.evaluation_id },
                        data: { grade_deadline: newDeadLine }
                    });
                }
            }

                const deletedextension = await prisma.extension_request.delete({
                    where: { id_extension_request: id }
                });
            
           

            return true;
        } catch (error) {
            logger.error('Error updating extension status:', { error, id, status });
            return null;
        }
    }
}