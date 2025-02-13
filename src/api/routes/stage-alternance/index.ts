import { CompanyController } from "@/api/controller/stage-alternance/company.controller";
import { JobOfferController } from "@/api/controller/stage-alternance/jobOffer.controller";
import { JobController } from "@/api/controller/stage-alternance/job.controller";
import { validateCompanyGetByIdRequest } from "@/api/middlewares/stag-alt/company.validation.middleware";
import { validateJobOfferGetByIdRequest } from "@/api/middlewares/stag-alt/jobOffer.validation.middleware";
import { validateJobOfferCreation } from "@/api/middlewares/stag-alt/jobOffer.validation.middleware";
import { validateJobCreation } from "@/api/middlewares/stag-alt/job.validation.middleware";

import { Router } from "express";
import { TutorController } from "@/api/controller/stage-alternance/tutor.controller";
import { validateTutorCreation } from "@/api/middlewares/stag-alt/tutor.validation.middleware";
import { validateDefenseCreation, validateDefenseRangeCreation, validateDisponibilitiesCreation } from "@/api/middlewares/stag-alt/defense.validation.middleware";
import { DefenseController } from "@/api/controller/stage-alternance/defense.controller";

export const createStagAlternanceRouter = (jobController: JobController, jobOfferController: JobOfferController, companyController: CompanyController, tutorController: TutorController, defenseController: DefenseController) => {
    const router = Router();

    router.post("/job-offer/add", validateJobOfferCreation, jobOfferController.addOffer)
    router.post("/job/add", validateJobCreation, jobController.addJob)
    router.get("/job/:id", jobController.getJobById)

    router.get("/job-offer", jobOfferController.getAll)
    router.get("/job-offer/:id", validateJobOfferGetByIdRequest, jobOfferController.getById)

    router.get("/company", companyController.getAll)
    // router.get("/company/:id", validateCompanyGetByIdRequest, companyController.getById)
    // router.get("/company/:id/blacklist", validateCompanyGetByIdRequest, companyController.blacklist)
    // router.get("/company/:id/unblacklist", validateCompanyGetByIdRequest, companyController.unblacklist)

    router.get("/tutor",  tutorController.getAvailableTutors)
    router.post("/tutor/create", validateTutorCreation, tutorController.createTutor)
    router.get("/tutor/:id/remove", tutorController.removeTutor)
    router.get("/tutor/:id", tutorController.getTutorById)
    router.get("/tutor/user/:id", tutorController.getTutorByUserId)
    router.post("/tutor/add-job",tutorController.addTutorToAJob)

    router.get("/defense/:defense_id", defenseController.getDefenseById)
    router.get("/defense/job/:job_id", defenseController.getDefenseByJobId)
    router.post("/defense", validateDefenseCreation, defenseController.createDefense)
    router.post("/defense-range", validateDefenseRangeCreation, defenseController.createDefenseRange)
    router.get("/defense-range/:job_id", defenseController.getDefenseRangeByJobId)
    router.post("/defense-range/tutor-disponibilities", validateDisponibilitiesCreation, defenseController.createTutorDisponibilities)
    router.post("/defense-range/mentor-disponibilities", validateDisponibilitiesCreation, defenseController.createMentorDisponibilities)

    return router
}

