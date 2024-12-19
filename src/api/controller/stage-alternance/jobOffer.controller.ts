import { JobOfferService } from "@/api/services/stag-alternance/jobOffer.service";
import { JobOfferSchema } from "@/types/stag-alt/joboffer.shema";
import { Prisma } from "@prisma/client";
import { JobOfferSchema } from "@/types/stag-alt/joboffer.shema";
import { Prisma } from "@prisma/client";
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
        if (!jobOfferFound) {
            res.status(404).json({ error: "Offer not found !" })
        if (!jobOfferFound) {
            res.status(404).json({ error: "Offer not found !" })
            return
        }
        res.status(200).json(jobOfferFound)
    }

    setOffer = async (req: Request, res: Response) => {
        try {
            const model = JobOfferSchema.parse(req.body) as Prisma.Job_offerUncheckedCreateInput;
            const result = await this.jobOfferService.create(model)
            if (!result) {
                throw new Error("Error while creating offer");
            }
            res.status(201).json({ message: "Offer created !" });
        } catch (error) {
            console.error("Error while creating offer " + error);
            res.status(500).json({ error: error });
        }

    }

}
export { JobOfferSchema };

