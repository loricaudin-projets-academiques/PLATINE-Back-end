import express from "express";
import ress from "./ress/index"
import ress from "./ress/index"
import { authorizationMiddleware } from "@/api/middlewares/authorization.middleware";
import { JobOfferService } from "../services/stag-alternance/jobOffer.service";
import { JobController } from "../controller/stage-alternance/job.controller";
import { JobService } from "../services/stag-alternance/job.service";
import { JobController } from "../controller/stage-alternance/job.controller";
import { JobService } from "../services/stag-alternance/job.service";
import { JobOfferController } from "../controller/stage-alternance/jobOffer.controller";
import { CompanyService } from "../services/stag-alternance/company.service";
import mail from "./mail/index"
import edtRouteur from "@/routes/edt/route"
import { UserController } from "@/controller/user/user.controller";

import { AuthService } from "@/api/services/auth/auth.service";
import { createUserRouter } from "@/routes/user/route";
import { createAuthRouter } from "@/routes/auth/route";
import { AuthController } from "@/controller/auth/auth.controller";
import { UserService } from "../services/user/user.service";
import { TutorController } from "../controller/stage-alternance/tutor.controller";
import { TutorService } from "../services/stag-alternance/tutor.service";
import { DefenseController } from "../controller/stage-alternance/defense.controller";
import { DefenseService } from "../services/stag-alternance/defense.service";
import { DefenseRangeService } from "../services/stag-alternance/defenseRange.service";
import { TutorDisponibilityService } from "../services/stag-alternance/tutorDisponibility.service";
import { MentorDisponibilityService } from "../services/stag-alternance/mentorDisponibility.service";
import {ModuleService} from '@/api/services/grade/module.service';
import {ModuleController} from '@/controller/grade/module.controller';
import { EvaluationController} from '@/controller/grade/evaluation.controller';
import {createGradeRouter} from '@/routes/grade';
import { EvaluationService } from "../services/grade/evaluation.service";

import { RoleController } from "@/controller/user/role.controller";
import { RoleService } from "../services/user/role.service";

import { DefenseSchedulerService } from "../services/stag-alternance/defense-scheduler.service";
import {ExtensionService} from '@/api/services/grade/extension.service';
import {ExtensionController} from '@/controller/grade/extension.controller';

import {RgpdController} from '@/controller/rgpd/rgpd.controller';
import {createRgpdRouter} from '@/routes/rgpd/index';
import {UserDataService} from '@/api/services/rgpd/userdata.service';
import { StudyReportController } from "@/controller/grade/studyReportController";

const router = express.Router();

router.use((req, res, next) => {
    if (req.path === '/auth/login' ) {
        return next();
    }
    authorizationMiddleware(req, res, next);
});
router.use((req, res, next) => {
    if (req.path === '/auth/login' ) {
        return next();
    }
    authorizationMiddleware(req, res, next);
});

router.get("/", async (req, res) => {
    res.status(200).json({ message: "Platine api works !" });
})
    res.status(200).json({ message: "Platine api works !" });
})

//Service
const jobOfferService = new JobOfferService()
const companyService = new CompanyService()
const authService = new AuthService()
const userService = new UserService()
const jobService = new JobService()
const tutorService = new TutorService()
const defenseRangeService = new DefenseRangeService()
const defenseService = new DefenseService(defenseRangeService)
const tutorDisponibilityService = new TutorDisponibilityService()
const mentorDisponilityService = new MentorDisponibilityService()
const moduleService = new ModuleService()
const evaluationService = new EvaluationService()
const roleService = new RoleService()
const defenseSchedulerService = new DefenseSchedulerService(defenseService)
const extensionService = new ExtensionService();
const rgpdService = new UserDataService();
const authService = new AuthService()
const userService = new UserService()
const jobService = new JobService()
const tutorService = new TutorService()
const defenseRangeService = new DefenseRangeService()
const defenseService = new DefenseService(defenseRangeService)
const tutorDisponibilityService = new TutorDisponibilityService()
const mentorDisponilityService = new MentorDisponibilityService()
const moduleService = new ModuleService()
const evaluationService = new EvaluationService()
const roleService = new RoleService()
const defenseSchedulerService = new DefenseSchedulerService(defenseService)
const extensionService = new ExtensionService();
const rgpdService = new UserDataService();

//Controller
const jobOfferController = new JobOfferController(jobOfferService, companyService, jobService, tutorService)
const authController = new AuthController(authService)
const userController = new UserController(userService)
const jobController = new JobController(jobService, jobOfferService, companyService);
const tutorController = new TutorController(tutorService, jobService)
const defenseController = new DefenseController(defenseService, defenseRangeService, tutorDisponibilityService, mentorDisponilityService, defenseSchedulerService, jobService, tutorService )
const moduleController = new ModuleController(moduleService)
const evaluationController = new EvaluationController(evaluationService)
const roleController = new RoleController(roleService)
const extensionController = new ExtensionController(extensionService);
const studyReportController = new StudyReportController();
const rgpdController = new RgpdController(rgpdService,authService);

router.use("/ress",ress)

router.use("/auth", createAuthRouter(authController));
router.use("/grade", createGradeRouter(moduleController, evaluationController, extensionController, studyReportController));
router.use("/user", createUserRouter(userController, roleController));
router.use("/rgpd", createRgpdRouter(rgpdController));
router.use("/edt", edtRouteur)
router.use("ress",ress)
router.use("/mail",mail)

export default router;
  
  