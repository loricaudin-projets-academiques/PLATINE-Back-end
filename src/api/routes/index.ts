import express from "express";
import edtRoute from "./Edt/route"
import stagAlt from "./stage-alternance/index"
import { authorizationMiddleware } from "@/api/middlewares/authorization.middleware";
import { createStagAlternanceRouter } from "./stage-alternance";
import { JobOfferService } from "../services/stag-alternance/jobOffer.service";
import edtRouteur from "@/routes/edt/route"
import { JobOfferController } from "../controller/stage-alternance/jobOffer.controller";
import { CompanyController } from "../controller/stage-alternance/company.controller";
import { CompanyService } from "../services/stag-alternance/company.service";
import {ModuleService} from '@/api/services/grade/module.service';
import {ModuleController} from '@/controller/grade/module.controller';
import { EvaluationController} from '@/controller/grade/evaluation.controller';
import {createGradeRouter} from '@/routes/grade';
import {EvaluationService} from '@/api/services/grade/evaluation.service';
const router = express.Router();

router.use(authorizationMiddleware)

router.get("/", async (req, res) => {
    res.status(200).json({ message: "Platine api works !" })
})

//Service
const jobOfferService = new JobOfferService()
const companyService = new CompanyService()
const moduleService = new ModuleService()
const evaluationService = new EvaluationService()

//Controller
const jobOfferController = new JobOfferController(jobOfferService)
const companyController = new CompanyController(companyService)
const moduleController = new ModuleController(moduleService)
const evaluationController = new EvaluationController(evaluationService)

router.use("/edt", edtRouteur)
router.use("/stag-alt", createStagAlternanceRouter(jobOfferController, companyController))
router.use("/grade", createGradeRouter(moduleController, evaluationController))

export default router;
