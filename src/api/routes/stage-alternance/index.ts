import { CompanyController } from "@/api/controller/stage-alternance/company.controller";
import { JobOfferController } from "@/api/controller/stage-alternance/jobOffer.controller";
import { JobController } from "@/api/controller/stage-alternance/job.controller";
import { validateCompanyGetByIdRequest } from "@/api/middlewares/company.validation.middleware";
import { validateJobOfferGetByIdRequest } from "@/api/middlewares/jobOffer.validation.middleware";
import { validateJobOfferCreation, validateJobCreation } from "@/api/middlewares/jobOffer.validation.middleware";

import { Router } from "express";

export const createStagAlternanceRouter = (jobController: JobController, jobOfferController: JobOfferController, companyController: CompanyController) => {
    const router = Router();

    router.post("/job-offer/add", validateJobOfferCreation, jobOfferController.addOffer)
    router.post("/job/add", validateJobCreation, jobController.addJob)
    router.get("/job/:id", jobController.getJobById)
    router.get("/job-offer", jobOfferController.getAll)
    router.get("/job-offer/:id", validateJobOfferGetByIdRequest, jobOfferController.getById)
    router.get("/company", companyController.getAll)
    router.get("/company/:id", validateCompanyGetByIdRequest, companyController.getById)
    router.get("/company/:id/blacklist", validateCompanyGetByIdRequest, companyController.blacklist)
    router.get("/company/:id/unblacklist", validateCompanyGetByIdRequest, companyController.unblacklist)

    return router
}

