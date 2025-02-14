import Mailgun from "mailgun.js"
import FormData from "form-data";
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

    async create(mail: Mail): Promise<boolean> {
        try {

            const mail_sender = await prisma.user.findUnique({
                where: {
                    id_user: mail.sender_id
                }
            })

            const mail_receiver = await prisma.user.findUnique({
                where: {
                    id_user: mail.receiver_id
                }
            })

            if (mail_receiver === null || mail_receiver.univ_email === null) {
                throw new Error("Id de l'expediteur invalide (introuvable en db)")
            }
            if (mail_sender === null || mail_sender.univ_email == null) {
                throw new Error("Id de celui qui recoit le mail invalide (introuvable en db)")
            }
            
            console.log("prepretest")
            const mailgun = new Mailgun(FormData);
            console.log("pretest")
            const mg = mailgun.client({ username: 'api', key:'key-c94c453105d964ee90c6b71db6576fc9-1654a412-9c1a652b'});
            console.log("test")
            await mg.messages.create('sandbox-123.mailgun.org', {
                from: "Excited User <mailgun@sandbox33ca57fa61d94c119fc11da658f03ac0.mailgun.org>",
                to: ["gheribij59@gmail.com"],
                subject: "Hello",
                text: "Testing some Mailgun awesomeness!",
                html: "<h1>Testing some Mailgun awesomeness!</h1>"
            })
            .then(msg => console.log(msg)) // logs response data
            .catch(err => console.log(err));

            console.log("test2")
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