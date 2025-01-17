import { JobService } from "@/api/services/stag-alternance/job.service";
import { JobOfferService } from "@/api/services/stag-alternance/jobOffer.service";
import { JobSchema, JobOfferSchema } from "@/types/stag-alt/job.shema";
import { CreateJobRequest } from "@/types/stag-alt/job.types";
import { Job, Prisma } from "@prisma/client";
import { Request, Response } from "express";
import { CompanyService } from "@/api/services/stag-alternance/company.service";
import { companyCreateShema } from "@/types/stag-alt/company.shema";

export class JobController {
    constructor(private jobService: JobService, private jobOfferService: JobOfferService,private companyService: CompanyService ) { }

    addJob = async (req: Request<{}, {}, CreateJobRequest>, res: Response) => {

        try {
            const job = JobSchema.parse(req.body) as Prisma.JobUncheckedCreateInput;

            if(!job.company_id) {
                const jobRequest = req.body as CreateJobRequest;
                this.companyService.create( companyCreateShema.parse(jobRequest.company) as Prisma.CompanyUncheckedCreateInput);
                console.log("company created successfully");
            }


            if (!job.job_offer_id) {
                const jobRequest = req.body as CreateJobRequest;
                this.jobOfferService.create(JobOfferSchema.parse(jobRequest.job_offer) as Prisma.Job_offerUncheckedCreateInput);
                console.log("jobOffer created successfully");
            }

            const createdJob = await this.jobService.createJob(job);
            if (!createdJob)
                throw new Error("Failed to create job");

            res.status(200).json("Job created successfully");
        } catch (error) {
            console.log("error when creating job", error);
            res.status(400).json({ error: error });
        }
    }

    getJobById = async (req: Request<{ id: string }, {}, {}>, res: Response) => {
        try {
            const job = await this.jobService.findJobById(req.params.id);
            if (!job)
                throw new Error("Job not found");

            res.status(200).json(job);
        } catch (error) {
            res.status(400).json({ error: error });
        }
    }

}


