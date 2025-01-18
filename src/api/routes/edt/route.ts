import { ModificationTicketService } from "@/api/services/edt/modificationTicket.service";
import { EnumService } from "@/api/services/enum.service";
import express from "express";
import { createModificationTicketRouter } from "./modificationTicket/route";
import { ModificationTicketController } from "@/api/controller/Edt/modificationTicket.controller";
import { RequestService } from "@/api/services/edt/request.service";
import { RequestController } from "@/api/controller/Edt/request.controller";
import { createRequestRouter } from "./request/route";
import { AvailabilityService } from "@/api/services/edt/availability.service";
import { AvailabilityController } from "@/api/controller/Edt/availability.controller";
import { createAvailabilityRouter } from "./availability/route";
import { ScheduleExportService } from "@/api/services/edt/scheduleExport.service";
import { ScheduleExportController } from "@/api/controller/Edt/scheduleExport.controller";
import { createScheduleExportRouter } from "./scheduleExport/route";
import { createRessourceRouter } from "./ressource/route";
import { RessourceController } from "@/api/controller/Edt/ressource.controller";
import { RessourceService } from "@/api/services/edt/ressource.service";
import { LessonController } from "@/api/controller/Edt/lesson.controller";
import { LessonService } from "@/api/services/edt/lesson.service";
import { UserService } from "@/api/services/user/user.services";
import { SemesterService } from "@/api/services/edt/semester.service";
import { ClassService } from "@/api/services/edt/class.service";
import { ModuleService } from "@/api/services/edt/module.service";
import { createLessonRouter } from "./lesson/route";
import { GroupService } from "@/api/services/edt/group.service";


const router = express.Router();

const enumService = new EnumService();
const modificationTicketService = new ModificationTicketService();
const requestService = new RequestService();
const availabilityService = new AvailabilityService();
const schedExportService = new ScheduleExportService();
const ressourceService = new RessourceService();
const lessonService = new LessonService();
const userService = new UserService();
const moduleService = new ModuleService();
const groupService = new GroupService();


const modificationTicketController = new ModificationTicketController(modificationTicketService, enumService);
const requestController = new RequestController(requestService, modificationTicketService, enumService);
const availabilityController = new AvailabilityController(availabilityService, enumService);
const schedExportController = new ScheduleExportController(schedExportService, enumService);
const ressourceController = new RessourceController(ressourceService);
const lessoncontroller = new LessonController(lessonService, userService, groupService, moduleService, enumService)

router.use("/ticket", createModificationTicketRouter(modificationTicketController));
router.use("/request", createRequestRouter(requestController));
router.use("/availability", createAvailabilityRouter(availabilityController));
router.use("/scheduleExport", createScheduleExportRouter(schedExportController));
router.use("/ressource", createRessourceRouter(ressourceController));
router.use("/lesson", createLessonRouter(lessoncontroller));

export default router;