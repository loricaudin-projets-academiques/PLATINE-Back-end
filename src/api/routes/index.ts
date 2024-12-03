import express from "express";
import edtRoute from "./Edt/route"
import { authorizationMiddleware } from "@/api/middlewares/authorization.middleware";
import { createStagAlternanceRouter } from "./stage-alternance";
import { JobOfferService } from "../services/stag-alternance/jobOffer.service";
import { AlternanceController } from "../controller/stage-alternance/alternance.controller";

const router = express.Router();

router.use(authorizationMiddleware)

router.get("/", async (req, res) => {
    res.status(200).json({message: "Platine api works !"})
}) 

router.use("/edt", edtRoute)
const jobOfferService = new JobOfferService()
const alternanceController = new AlternanceController(jobOfferService)
router.use("/stag-alt", createStagAlternanceRouter(alternanceController))

export default router;
