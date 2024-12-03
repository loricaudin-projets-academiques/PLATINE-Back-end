import prisma from "@/libs/prisma";
import { checkStringNotEmpty } from "@/utils/check";
import { Prisma, Application } from "@prisma/client";
import logger from "@/utils/logger";
import { EncryptionService } from "@/utils/encryption/encryption.service";
import { ApplicationCreateDTO } from "@/types/stag-alt/application.type";

export class ApplicationService {
    constructor(private encryptionService: EncryptionService) {}

    private async decryptField(
        value: string,
        keyId: string,
        version: number
    ): Promise<string> {
        try {
            return await this.encryptionService.decrypt({
                value,
                keyId,
                version
            });
        } catch (error) {
            logger.error('Decryption error:', { error, keyId });
            return '[DECRYPTION_ERROR]';
        }
    }

    private async transformApplication(application: Application): Promise<Application> {
        if (!application) return null;

        return {
            ...application,
            cover_letter: await this.decryptField(
                application.cover_letter,
                application.cover_letter_key_id,
                application.cover_letter_key_version
            )
        };
    }

    private async transformApplications(applications: Application[]): Promise<Application[]> {
        return Promise.all(applications.map(app => this.transformApplication(app)));
    }

    async findById(id: string): Promise<Application | null> {
        if (!checkStringNotEmpty(id)) {
            return null;
        }
        
        try {
            const application = await prisma.application.findUnique({
                where: { id_application: id },
                include: {
                    user: true,
                    job_offer: true
                }
            });

            return this.transformApplication(application);
        } catch (error) {
            logger.error('Error finding application by id:', { error, id });
            return null;
        }
    }

    async findByUserId(userId: string): Promise<Application[]> {
        if (!checkStringNotEmpty(userId)) {
            return [];
        }

        try {
            const applications = await prisma.application.findMany({
                where: { user_id: userId },
                include: {
                    job_offer: true
                }
            });

            return this.transformApplications(applications);
        } catch (error) {
            logger.error('Error finding applications by user id:', { error, userId });
            return [];
        }
    }

    async findByJobOfferId(jobOfferId: string): Promise<Application[]> {
        if (!checkStringNotEmpty(jobOfferId)) {
            return [];
        }

        try {
            const applications = await prisma.application.findMany({
                where: { job_offer_id: jobOfferId },
                include: {
                    user: true
                }
            });

            return this.transformApplications(applications);
        } catch (error) {
            logger.error('Error finding applications by job offer id:', { error, jobOfferId });
            return [];
        }
    }

    async create(applicationData: ApplicationCreateDTO): Promise<boolean> {
        if (!applicationData.cover_letter) {
            logger.warn('Failed to create application: Missing cover letter');
            return false;
        }

        try {
            const encryptedCoverLetter = await this.encryptionService.encrypt(
                applicationData.cover_letter,
                null // Laisse le service de chiffrement générer une nouvelle clé
            );

            await prisma.application.create({
                data: {
                    job_offer_id: applicationData.job_offer_id,
                    user_id: applicationData.user_id,
                    cover_letter: encryptedCoverLetter.value,
                    cover_letter_key_id: encryptedCoverLetter.keyId,
                    cover_letter_key_version: encryptedCoverLetter.version,
                    status: applicationData.status,
                    created_by_user_id: applicationData.created_by_user_id,
                    updated_by_user_id: applicationData.updated_by_user_id
                }
            });

            logger.info('Application created successfully');
            return true;
        } catch (error) {
            logger.error('Failed to create application', { error });
            return false;
        }
    }

    async update(id: string, updateData: Partial<ApplicationCreateDTO>): Promise<boolean> {
        if (!checkStringNotEmpty(id)) {
            return false;
        }

        try {
            const updatePayload: any = {
                updated_date: new Date()
            };

            if (updateData.cover_letter) {
                const encryptedCoverLetter = await this.encryptionService.encrypt(
                    updateData.cover_letter,
                    null
                );
                updatePayload.cover_letter = encryptedCoverLetter.value;
                updatePayload.cover_letter_key_id = encryptedCoverLetter.keyId;
                updatePayload.cover_letter_key_version = encryptedCoverLetter.version;
            }

            if (updateData.status) updatePayload.status = updateData.status;
            if (updateData.updated_by_user_id) {
                updatePayload.updated_by_user_id = updateData.updated_by_user_id;
            }

            await prisma.application.update({
                where: { id_application: id },
                data: updatePayload
            });

            return true;
        } catch (error) {
            logger.error('Failed to update application', { error, applicationId: id });
            return false;
        }
    }

    async delete(id: string): Promise<boolean> {
        if (!checkStringNotEmpty(id)) {
            return false;
        }

        try {
            await prisma.application.delete({
                where: { id_application: id }
            });
            logger.info('Application deleted successfully');
            return true;
        } catch (error) {
            logger.error('Failed to delete application', { error });
            return false;
        }
    }
}