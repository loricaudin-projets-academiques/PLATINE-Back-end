import { JobOfferService } from "@/api/services/stag-alternance/jobOffer.service";
import { Request, Response } from "express";

export class JobOfferController {
    constructor(private jobOfferService: JobOfferService) { }

    getAll = async (req: Request, res: Response) => {
        const allJobsOffers = await this.jobOfferService.findAll()
        res.status(200).json(allJobsOffers);
    }

    getById = async (req: Request, res: Response) => {
        const { id } = req.params
        const jobOfferFound = await this.jobOfferService.findById(id)
        if(!jobOfferFound){
            res.status(404).json({error: "Offer not found !"})
            return
        }
        res.status(200).json(jobOfferFound)
    }

}
