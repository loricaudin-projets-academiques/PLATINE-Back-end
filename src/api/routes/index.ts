import express from "express";
import { authorizationMiddleware } from "@/api/middlewares/authorization.middleware";
import { createStagAlternanceRouter } from "./stage-alternance";
import { JobOfferService } from "../services/stag-alternance/jobOffer.service";
import { AlternanceController } from "../controller/stage-alternance/alternance.controller";
import edtRouteur from "@/routes/edt/route"
import { JobOfferController } from "../controller/stage-alternance/jobOffer.controller";
import { CompanyController } from "../controller/stage-alternance/company.controller";
import { CompanyService } from "../services/stag-alternance/company.service";
<<<<<<< HEAD
<<<<<<< HEAD
import { UserController } from "../controller/user/user.controler";
import { createUserRouter } from "./user/route";
=======
import { AuthService } from "@/api/services/auth/auth.service";
import { createUserRouter } from "@/routes/user/route";
import { createAuthRouter } from "@/routes/auth/route";
import { AuthController } from "@/controller/auth/auth.controller";
import { UserService } from "../services/user/user.services";
import { UserController } from "../controller/user/user.controller";
>>>>>>> 8ebd3c98e47fc99e09830d70c55ae1b1b06d4bbe
=======
import { RoleController } from "../controller/user/role.controler";
import { createUserRouter } from "./user/route";
import { RoleService,} from "../services/user/role.service";
>>>>>>> feat/createrole
const router = express.Router();

// router.use(authorizationMiddleware)

router.get("/", authorizationMiddleware, async (req, res) => {
    res.status(200).json({message: "Platine api works !"})
}) 

//Service
const jobOfferService = new JobOfferService()
const companyService = new CompanyService()
<<<<<<< HEAD
const authService = new AuthService()
const userService = new UserService()
=======
const roleService = new RoleService()
>>>>>>> feat/createrole

//Controller
const alternanceController = new AlternanceController(jobOfferService)
const jobOfferController = new JobOfferController(jobOfferService)
const companyController = new CompanyController(companyService)
<<<<<<< HEAD
const authController = new AuthController(authService)
const userController = new UserController(userService)
=======
const userController = new RoleController(roleService)
>>>>>>> feat/createrole

router.use("/edt", authorizationMiddleware, edtRouteur)
router.use("/stag-alt", authorizationMiddleware, createStagAlternanceRouter(alternanceController, jobOfferController, companyController))
router.use("/auth", createAuthRouter(authController))
router.use("/user", createUserRouter(userController))

export default router;
