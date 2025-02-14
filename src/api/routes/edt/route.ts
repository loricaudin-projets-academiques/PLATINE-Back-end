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
import { createRessourceRouter } from "./ressource/route";
import { RessourceController } from "@/api/controller/Edt/ressource.controller";
import { RessourceService } from "@/api/services/edt/ressource.service";
import { LessonController } from "@/api/controller/Edt/lesson.controller";
import { LessonService } from "@/api/services/edt/lesson.service";
import { UserService } from "@/api/services/user/user.service";
import { ModuleService } from "@/api/services/edt/module.service";
import { createLessonRouter } from "./lesson/route";
import { GroupService } from "@/api/services/edt/group.service";
import { ScheduleService } from "@/api/services/edt/schedule.service";
import { ScheduleController } from "@/api/controller/Edt/schedule.controller";
import { createScheduleRouter } from "./schedule/route";
import { RoomService } from "@/api/services/edt/room.service";


const router = express.Router();

const enumService = new EnumService();
const modificationTicketService = new ModificationTicketService();
const requestService = new RequestService();
const availabilityService = new AvailabilityService();
const scheduleService = new ScheduleService();
const ressourceService = new RessourceService();
const lessonService = new LessonService();
const userService = new UserService();
const moduleService = new ModuleService();
const groupService = new GroupService();
const roomService = new RoomService();

const modificationTicketController = new ModificationTicketController(modificationTicketService, enumService);
const requestController = new RequestController(requestService, modificationTicketService, enumService);
const availabilityController = new AvailabilityController(availabilityService, enumService);
const scheduleController = new ScheduleController(scheduleService, modificationTicketService, enumService, lessonService, ressourceService);
const ressourceController = new RessourceController(ressourceService);
const lessoncontroller = new LessonController(lessonService, userService, groupService, moduleService, enumService, roomService)

router.use("/ticket", createModificationTicketRouter(modificationTicketController));
router.use("/request", createRequestRouter(requestController));
router.use("/availability", createAvailabilityRouter(availabilityController));
router.use("/schedule", createScheduleRouter(scheduleController))
router.use("/ressource", createRessourceRouter(ressourceController));
router.use("/lesson", createLessonRouter(lessoncontroller));

export default router;