import express from "express";
import ress from "./ress/index"
import { authorizationMiddleware } from "@/api/middlewares/authorization.middleware";
import { JobOfferService } from "../services/stag-alternance/jobOffer.service";
import { CompanyService } from "../services/stag-alternance/company.service";
import mail from "./mail/index"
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

router.use("/ress",ress)
router.use("/mail",mail)

export default router;
