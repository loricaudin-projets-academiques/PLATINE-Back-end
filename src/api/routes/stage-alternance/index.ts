import { AlternanceController } from "@/api/controller/stage-alternance/alternance.controller";
import jobOfferService from "@/api/services/stag-alternance/jobOffer.service";
import { Router } from "express";

const router = Router();
const alternanceController = new AlternanceController(jobOfferService)

router.get("/", alternanceController.getAll)

export default router
