import { JobOfferService } from "@/api/services/stag-alternance/jobOffer.service";
import { JobOfferSchema } from "@/types/stag-alt/job.schema";
import { Prisma } from "@prisma/client";
import { Request, Response } from "express";
import { CreateJobOfferRequest } from "@/types/stag-alt/job.types";
import { CompanyService } from "@/api/services/stag-alternance/company.service";
import { JobService } from "@/api/services/stag-alternance/job.service";
import { TutorService } from "@/api/services/stag-alternance/tutor.service";
import { companyCreateSchema } from "@/types/stag-alt/company.schema";

export class JobOfferController {
    constructor(private jobOfferService: JobOfferService, private companyService: CompanyService, private jobService: JobService, private tutorService: TutorService ) { }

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
    }

    addOffer = async (req: Request, res: Response) => {
        try {
            const model = JobOfferSchema.parse(req.body) as Prisma.Job_offerUncheckedCreateInput;

            if (!model.company_id) {
                const jobOfferRequest = req.body as CreateJobOfferRequest;
                var company_id = await this.companyService.create(companyCreateSchema.parse(jobOfferRequest.company) as Prisma.CompanyUncheckedCreateInput)
                if (company_id) {
                    model.company_id = company_id;
                    console.log("company created successfully");
                } else {
                    throw new Error("Failed to create company");
                }
            }

            const result = await this.jobOfferService.create(model)
            if (!result) {
                throw new Error("Error while creating offer");
            }

            res.status(201).json({ message: "Offer created !" });
        } catch (error) {
            console.error("Error while creating offer " + error);
            res.status(500).json({ error:  (error as Error).message });
        }

    }

}
export { JobOfferSchema };

