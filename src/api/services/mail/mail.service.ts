import  nodemailer  from 'nodemailer';
import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Mail } from "@prisma/client"
import logger from "@/utils/logger"
import nodemailer from "nodemailer"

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
                where:{
                    id_user: mail.sender_id
                }
            })

            const mail_receiver = await prisma.user.findUnique({
                where:{
                    id_user: mail.receiver_id
                }
            })

            if (mail_receiver === null || mail_receiver.univ_email === null ){
                throw new Error("Id de l'expediteur invalide (introuvable en db)")
            }
            if (mail_sender === null || mail_sender.univ_email == null){
                throw new Error("Id de celui qui recoit le mail invalide (introuvable en db)")
            }
            
            const transporter = nodemailer.createTransport({
                host: 'smtp.mailersend.net', 
                port: 587,
                secure: false, 
                auth: {
                    user: 'MS_lkSfrY@trial-pr9084zqw9j4w63d.mlsender.net', 
                    pass: 'UpcB0fBRECYBjdQM',          
                },
            });
            const mailOptions = {
                from: mail_sender.univ_email,       
                to: mail_receiver.univ_email,       // Le destinataire
                subject: mail.subject,      // Objet du mail
                text: mail.message,         // Contenu textuel
                // Ajout des pièces jointes (si elles existent)
                // attachments:
            };
            await transporter.sendMail(mailOptions);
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