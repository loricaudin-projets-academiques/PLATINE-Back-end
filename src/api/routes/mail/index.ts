
import { MailController } from "@/api/controller/mail/MailController";
import { MailService } from "@/api/services/mail/mail.service";
import { Router } from "express";

const router = Router();
const mailController = new MailController()

router.post("/sendMail",mailController.sendMail)

export default router
