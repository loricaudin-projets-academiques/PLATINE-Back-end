import { ModificationTicketService } from "@/api/services/edt/modificationTicket.service";
import { EnumService } from "@/api/services/enum.service";
import express from "express";
import { createModificationTicketRouter } from "./modificationTicket/route";
import { ModificationTicketController } from "@/api/controller/Edt/modificationTicket.controller";
import { RequestService } from "@/api/services/edt/request.service";
import { RequestController } from "@/api/controller/Edt/request.controller";
import { createRequestRouteur } from "./request/route";


const router = express.Router();

const enumService = new EnumService()
const modificationTicketService = new ModificationTicketService()
const requestService = new RequestService()

const modificationTicketController = new ModificationTicketController(modificationTicketService, enumService)
const requestController = new RequestController(requestService, modificationTicketService, enumService)

router.use("/ticket", createModificationTicketRouter(modificationTicketController))
router.use("/request", createRequestRouteur(requestController))

export default router;