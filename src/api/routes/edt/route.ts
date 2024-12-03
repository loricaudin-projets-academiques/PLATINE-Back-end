import { ModificationTicketService } from "@/api/services/edt/modificationTicket.service";
import { EnumService } from "@/api/services/enum.service";
import express from "express";
import { createModificationTicketRouter } from "./modificationTicket/route";
import { ModificationTicketController } from "@/api/controller/Edt/modificationTicket.controller";


const router = express.Router();

const enumService = new EnumService()
const modificationTicketService = new ModificationTicketService()
const modificationTicketController = new ModificationTicketController(modificationTicketService, enumService)
router.use("/ticket", createModificationTicketRouter(modificationTicketController))

export default router;