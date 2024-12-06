import express from "express";

import { authorizationMiddleware } from "@/api/middlewares/authorization.middleware";
import { createStagAlternanceRouter } from "./stage-alternance";
import { JobOfferService } from "../services/stag-alternance/jobOffer.service";
import { AlternanceController } from "../controller/stage-alternance/alternance.controller";
import edtRouteur from "@/routes/edt/route"
import { JobOfferController } from "../controller/stage-alternance/jobOffer.controller";
const router = express.Router();

router.use(authorizationMiddleware)

router.get("/", async (req, res) => {
    res.status(200).json({message: "Platine api works !"})
}) 

//Service
//Service
const jobOfferService = new JobOfferService()

//Controller
const alternanceController = new AlternanceController(jobOfferService)
const jobOfferController = new JobOfferController(jobOfferService)

router.use("/edt", edtRouteur)
router.use("/stag-alt", createStagAlternanceRouter(alternanceController, jobOfferController))

export default router;
