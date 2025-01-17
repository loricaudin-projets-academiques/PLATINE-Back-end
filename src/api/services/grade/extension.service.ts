import prisma from '@/libs/prisma';
import logger from '@/utils/logger';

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
            const extensions = await prisma.extension_request.findMany();
            return extensions;
        } catch (error) {
            logger.error('Error finding extensions:', error);
            return [];
        }
    }
}