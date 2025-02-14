import { JobService } from "@/api/services/stag-alternance/job.service";
import { JobOfferService } from "@/api/services/stag-alternance/jobOffer.service";
import { JobSchema, JobOfferSchema } from "@/types/stag-alt/job.schema";
import { CreateJobRequest } from "@/types/stag-alt/job.types";
import { Job, Prisma } from "@prisma/client";
import { Request, Response } from "express";
import { CompanyService } from "@/api/services/stag-alternance/company.service";
import { companyCreateSchema } from "@/types/stag-alt/company.schema";

export class JobController {
    constructor(private jobService: JobService, private jobOfferService: JobOfferService, private companyService: CompanyService) { }

    addJob = async (req: Request<{}, {}, CreateJobRequest>, res: Response) => {

        try {
            const job = JobSchema.parse(req.body) as Prisma.JobUncheckedCreateInput;

            if (!job.company_id) {
                const jobRequest = req.body as CreateJobRequest;
                var result = await this.companyService.create(companyCreateSchema.parse(jobRequest.company) as Prisma.CompanyUncheckedCreateInput)
                if (result) {
                    job.company_id = result;
                    console.log("company created successfully, id = ", result);
                } else {
                    throw new Error("Failed to create company");
                }
            }


            if (!job.job_offer_id) {
                const jobRequest = req.body as CreateJobRequest;
                jobRequest.job_offer.company_id = job.company_id;
                const newModel = { ...jobRequest, created_by:{connect:{id_user:jobRequest.created_by_user_id}} }
                var result = await this.jobOfferService.create(JobOfferSchema.parse(newModel.job_offer) as Prisma.Job_offerUncheckedCreateInput)
                if (result) {
                    job.job_offer_id = result;
                    console.log("jobOffer created successfully, id =", result);
                } else {
                    throw new Error("Failed to create jobOffer");
                }
            }

            const createdJob = await this.jobService.createJob(job);
            if (!createdJob)
                throw new Error("Failed to create job");

            res.status(200).json("Job created successfully");
        } catch (error) {
            console.log("error when creating job", error);
            res.status(400).json({ error: (error as Error).message});
        }
    }

    getJobById = async (req: Request<{ id: string }, {}, {}>, res: Response) => {
        try {
            const job = await this.jobService.findJobById(req.params.id);
            if (!job)
                throw new Error("Job not found");

            res.status(200).json(job);
        } catch (error) {
            res.status(400).json({ error: (error as Error).message });
        }
    }
}


