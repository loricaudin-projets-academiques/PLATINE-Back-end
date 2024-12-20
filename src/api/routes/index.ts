import express from "express";

import { authorizationMiddleware } from "@/api/middlewares/authorization.middleware";
import { createStagAlternanceRouter } from "./stage-alternance";
import { JobOfferService } from "../services/stag-alternance/jobOffer.service";
import { AlternanceController } from "../controller/stage-alternance/alternance.controller";
import edtRouteur from "@/routes/edt/route"
import { JobOfferController } from "../controller/stage-alternance/jobOffer.controller";
import { CompanyController } from "../controller/stage-alternance/company.controller";
import { CompanyService } from "../services/stag-alternance/company.service";
import { RoleController } from "../controller/user/role.controler";
import { createUserRouter } from "./user/route";
import { RoleService,} from "../services/user/role.service";
const router = express.Router();

router.use(authorizationMiddleware)

router.get("/", async (req, res) => {
    res.status(200).json({message: "Platine api works !"})
}) 

//Service
const jobOfferService = new JobOfferService()
const companyService = new CompanyService()
const roleService = new RoleService()

//Controller
const alternanceController = new AlternanceController(jobOfferService)
const jobOfferController = new JobOfferController(jobOfferService)
const companyController = new CompanyController(companyService)
const userController = new RoleController(roleService)

router.use("/edt", edtRouteur)
router.use("/stag-alt", createStagAlternanceRouter(alternanceController, jobOfferController, companyController))
router.use("/user",createUserRouter(userController)) 

export default router;
