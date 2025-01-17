import { CompanyController } from "@/api/controller/stage-alternance/company.controller";
import { JobOfferController } from "@/api/controller/stage-alternance/jobOffer.controller";
import { JobController } from "@/api/controller/stage-alternance/job.controller";
import { validateCompanyGetByIdRequest } from "@/api/middlewares/company.validation.middleware";
import { validateJobOfferGetByIdRequest } from "@/api/middlewares/stag-alt/jobOffer.validation.middleware";
import { validateJobOfferCreation } from "@/api/middlewares/stag-alt/jobOffer.validation.middleware";
import { validateJobCreation } from "@/api/middlewares/stag-alt/job.validation.middleware";

import { Router } from "express";
import { TutorController } from "@/api/controller/stage-alternance/tutor.controller";
import { validateTutorCreation } from "@/api/middlewares/stag-alt/tutor.validation.middleware";

export const createStagAlternanceRouter = (jobController: JobController, jobOfferController: JobOfferController, companyController: CompanyController, tutorController: TutorController) => {
    const router = Router();

    router.post("/job-offer/add", validateJobOfferCreation, jobOfferController.addOffer)
    router.post("/job/add", validateJobCreation, jobController.addJob)
    router.get("/job/:id", jobController.getJobById)
    router.get("/job-offer", jobOfferController.getAll)
    router.get("/job-offer/:id", validateJobOfferGetByIdRequest, jobOfferController.getById)
    router.get("/company", companyController.getAll)
    router.get("/company/:id", validateCompanyGetByIdRequest, companyController.getById)
    router.get("/company/:id/blacklist", validateCompanyGetByIdRequest, companyController.blacklist)
    router.post("/tutor/create", validateTutorCreation, tutorController.createTutor)
    return router
}

