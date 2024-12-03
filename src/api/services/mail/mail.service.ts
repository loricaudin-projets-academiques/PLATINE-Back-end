import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Mail } from "@prisma/client"
import logger from "@/utils/logger"

export class MailService {
    async findById(id: string): Promise<Mail | null> {
        if (!checkStringNotEmpty(id)) return null
        return await prisma.mail.findUnique({
            where: { id_mail: id },
            include: {
                sender: true,
                receiver: true,
                parent_mail: true,
                event: true,
                mail_receivers: {
                    include: {
                        mail_receiver_interactions: true
                    }
                },
                child_mails: true
            }
        })
    }

    async create(mail: Prisma.MailCreateInput): Promise<boolean> {
        try {
            await prisma.mail.create({ data: mail })
            return true
        } catch (error) {
            logger.error('Failed to create mail', { error })
            return false
        }
    }

    async findBySenderId(senderId: string): Promise<Mail[]> {
        return await prisma.mail.findMany({
            where: { sender_id: senderId },
            include: {
                mail_receivers: true,
                event: true
            }
        })
    }

    async findByReceiverId(receiverId: string): Promise<Mail[]> {
        return await prisma.mail.findMany({
            where: { receiver_id: receiverId },
            include: {
                sender: true,
                event: true
            }
        })
    }

    async findByEventId(eventId: string): Promise<Mail[]> {
        return await prisma.mail.findMany({
            where: { event_id: eventId },
            include: {
                sender: true,
                receiver: true
            }
        })
    }

    async getMailThread(parentMailId: string): Promise<Mail[]> {
        return await prisma.mail.findMany({
            where: { parent_mail_id: parentMailId },
            include: {
                sender: true,
                receiver: true,
                mail_receivers: true
            },
            orderBy: {
                created_date: 'asc'
            }
        })
    }
}

export default new MailService()