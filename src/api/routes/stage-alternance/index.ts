import { AlternanceController } from "@/api/controller/stage-alternance/alternance.controller";
import { JobOfferController } from "@/api/controller/stage-alternance/jobOffer.controller";
import { validateGetByIdRequest } from "@/api/middlewares/jobOffer.validation.middleware";
import { Router } from "express";

export const createStagAlternanceRouter = (alternanceController: AlternanceController, jobOfferController: JobOfferController) => {
    const router = Router();

    router.get("/", alternanceController.getAll)
    router.post("/alternance/offer/add", alternanceController.createOffer)
    router.get("/job-offer", jobOfferController.getAll)
    router.get("/job-offer/:id", validateGetByIdRequest, jobOfferController.getById)
    return router
}

