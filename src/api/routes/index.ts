import express from "express";
import { authorizationMiddleware } from "@/api/middlewares/authorization.middleware";
import { createStagAlternanceRouter } from "./stage-alternance";
import { JobOfferService } from "../services/stag-alternance/jobOffer.service";
import { JobController } from "../controller/stage-alternance/job.controller";
import { JobService } from "../services/stag-alternance/job.service";
import edtRouteur from "@/routes/edt/route"
import { JobOfferController } from "../controller/stage-alternance/jobOffer.controller";
import { CompanyController } from "../controller/stage-alternance/company.controller";
import { CompanyService } from "../services/stag-alternance/company.service";
import { AuthService } from "@/api/services/auth/auth.service";
import { createUserRouter } from "@/routes/user/route";
import { createAuthRouter } from "@/routes/auth/route";
import { AuthController } from "@/controller/auth/auth.controller";
import { UserService } from "../services/user/user.services";
import { UserController } from "../controller/user/user.controller";
import { TutorController } from "../controller/stage-alternance/tutor.controller";
import { TutorService } from "../services/stag-alternance/tutor.service";
const router = express.Router();

router.use(authorizationMiddleware)

router.get("/", async (req, res) => {
    res.status(200).json({ message: "Platine api works !" })
})

//Service
const jobOfferService = new JobOfferService()
const companyService = new CompanyService()
const authService = new AuthService()
const userService = new UserService()
const jobService = new JobService()
const tutorService = new TutorService()

//Controller
const jobOfferController = new JobOfferController(jobOfferService)
const companyController = new CompanyController(companyService)
const authController = new AuthController(authService)
const userController = new UserController(userService)
const jobController = new JobController(jobService, jobOfferService, companyService);
const tutorController = new TutorController(tutorService)

router.use("/edt", edtRouteur)
router.use("/stag-alt", createStagAlternanceRouter(jobController,jobOfferController, companyController, tutorController))
router.use("/auth", createAuthRouter(authController))
router.use("/user", createUserRouter(userController))

export default router;
