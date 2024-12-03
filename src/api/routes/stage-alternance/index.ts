import { AlternanceController } from "@/api/controller/stage-alternance/alternance.controller";
import { CompanyController } from "@/api/controller/stage-alternance/company.controller";
import { JobOfferController } from "@/api/controller/stage-alternance/jobOffer.controller";
import { validateCompanyGetByIdRequest } from "@/api/middlewares/company.validation.middleware";
import { validateJobOfferGetByIdRequest } from "@/api/middlewares/jobOffer.validation.middleware";
import { validateJobCreation } from "@/api/middlewares/jobOffer.validation.middleware";
import { Router } from "express";

export const createStagAlternanceRouter = (alternanceController: AlternanceController, jobOfferController: JobOfferController, companyController: CompanyController) => {
    const router = Router();

    router.get("/", alternanceController.getAll)
    router.post("/alternance/offer/add", alternanceController.createOffer)
    return router
}

