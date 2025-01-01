import { ModificationTicketService } from "@/api/services/edt/modificationTicket.service";
import { EnumService } from "@/api/services/enum.service";
import express from "express";
import { createModificationTicketRouter } from "./modificationTicket/route";
import { ModificationTicketController } from "@/api/controller/Edt/modificationTicket.controller";
import { RequestService } from "@/api/services/edt/request.service";
import { RequestController } from "@/api/controller/Edt/request.controller";
import { createRequestRouteur } from "./request/route";
import { AvailabilityService } from "@/api/services/edt/availability.service";
import { AvailabilityController } from "@/api/controller/Edt/availability.controller";
import { createAvailabilityRouteur } from "./availability/route";
import { ScheduleExportService } from "@/api/services/edt/scheduleExport.service";
import { ScheduleExportController } from "@/api/controller/Edt/scheduleExport.controller";
import { createScheduleExportRouter } from "./scheduleExport/route";


const router = express.Router();

const enumService = new EnumService();
const modificationTicketService = new ModificationTicketService();
const requestService = new RequestService();
const availabilityService = new AvailabilityService();
const schedExportService = new ScheduleExportService();

const modificationTicketController = new ModificationTicketController(modificationTicketService, enumService);
const requestController = new RequestController(requestService, modificationTicketService, enumService);
const availabilityController = new AvailabilityController(availabilityService, enumService);
const schedExportController = new ScheduleExportController(schedExportService, enumService);

router.use("/ticket", createModificationTicketRouter(modificationTicketController));
router.use("/request", createRequestRouteur(requestController));
router.use("/availability", createAvailabilityRouteur(availabilityController));
router.use("/scheduleExport", createScheduleExportRouter(schedExportController));

export default router;