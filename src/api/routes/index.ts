import express from "express";
import edtRoute from "./Edt/route"
import stagAlt from "./stage-alternance/index"
import { authorizationMiddleware } from "@/api/middlewares/authorization.middleware";
import { createStagAlternanceRouter } from "./stage-alternance";
import { JobOfferService } from "../services/stag-alternance/jobOffer.service";
import { JobController } from "../controller/stage-alternance/job.controller";
import { JobService } from "../services/stag-alternance/job.service";
import edtRouteur from "@/routes/edt/route"
import { JobOfferController } from "../controller/stage-alternance/jobOffer.controller";
import { CompanyController } from "../controller/stage-alternance/company.controller";
import { CompanyService } from "../services/stag-alternance/company.service";
const router = express.Router();

router.use(authorizationMiddleware)

router.get("/", async (req, res) => {
    res.status(200).json({ message: "Platine api works !" })
})

//Service
const jobOfferService = new JobOfferService()
const companyService = new CompanyService()
const jobService = new JobService()

//Controller
const jobOfferController = new JobOfferController(jobOfferService)
const companyController = new CompanyController(companyService)
const jobController = new JobController(jobService);

router.use("/edt", edtRouteur)
router.use("/stag-alt", createStagAlternanceRouter(jobController,jobOfferController, companyController))

export default router;
