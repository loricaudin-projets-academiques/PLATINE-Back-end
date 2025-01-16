import express from "express";
import { authorizationMiddleware } from "@/api/middlewares/authorization.middleware";
import { JobOfferService } from "../services/stag-alternance/jobOffer.service";
import { CompanyService } from "../services/stag-alternance/company.service";
const router = express.Router();

router.use(authorizationMiddleware)

router.get("/", async (req, res) => {
    res.status(200).json({message: "Platine api works !"})
}) 

//Service
//Service
const jobOfferService = new JobOfferService()
const companyService = new CompanyService()

//Controller


export default router;
