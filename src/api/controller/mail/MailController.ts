import { MailService } from '@/api/services/mail/mail.service';
import prisma from '@/libs/prisma';
import { Request, Response } from "express"


const mailService = new MailService()

export class MailController {
    async sendMail (req:Request,res:Response){
        const {mail} = req.body;
        const response = await mailService.create(mail)
        if (response){
            res.send("Mail envoyé").status(200)
        }
        else{
            res.send("Mail non envoye").status(400)
        }
    }
}
