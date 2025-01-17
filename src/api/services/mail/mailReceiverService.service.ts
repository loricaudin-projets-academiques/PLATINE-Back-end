import prisma from "@/libs/prisma"
import { Prisma, Mail_receiver } from "@prisma/client"
import logger from "@/utils/logger"

export class MailReceiverService {
    async create(mailReceiver: Prisma.Mail_receiverCreateInput): Promise<boolean> {
        try {
            await prisma.mail_receiver.create({ data: mailReceiver })
            return true
        } catch (error) {
            logger.error('Failed to create mail receiver', { error })
            return false
        }
    }

    async findByMailId(mailId: string): Promise<Mail_receiver[]> {
        return await prisma.mail_receiver.findMany({
            where: { mail_id: mailId },
            include: {
                user: true,
                mail_receiver_interactions: true
            }
        })
    }

    async addInteraction(interaction: Prisma.Mail_receiver_interactionCreateInput): Promise<boolean> {
        try {
            await prisma.mail_receiver_interaction.create({ data: interaction })
            return true
        } catch (error) {
            logger.error('Failed to create interaction', { error })
            return false
        }
    }
}

export default new MailReceiverService()