import { CompanyController } from "@/api/controller/stage-alternance/company.controller";
import { JobOfferController } from "@/api/controller/stage-alternance/jobOffer.controller";
import { validateCompanyGetByIdRequest } from "@/api/middlewares/company.validation.middleware";
import { validateJobOfferGetByIdRequest } from "@/api/middlewares/jobOffer.validation.middleware";
import { validateJobCreation } from "@/api/middlewares/jobOffer.validation.middleware";
import { Router } from "express";

export const createStagAlternanceRouter = (jobOfferController: JobOfferController, companyController: CompanyController) => {
    const router = Router();

    router.post("/job-offer/add", validateJobCreation, jobOfferController.setOffer)
    router.get("/job-offer", jobOfferController.getAll)
    router.get("/job-offer/:id", validateJobOfferGetByIdRequest, jobOfferController.getById)
    router.get("/company", companyController.getAll)
    router.get("/company/:id", validateCompanyGetByIdRequest, companyController.getById)
    router.get("/company/:id/blacklist", validateCompanyGetByIdRequest, companyController.blacklist)
    return router
}

