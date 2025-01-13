import { JobService } from "@/api/services/stag-alternance/job.service";
import { JobSchema } from "@/types/stag-alt/job.shema";
import { CreateJobRequest } from "@/types/stag-alt/job.types";
import { Job, Prisma } from "@prisma/client";
import { Request, Response } from "express";

export class JobController {
    constructor(private jobService: JobService) { }

    addJob = async (req: Request<{}, {}, CreateJobRequest>, res: Response) => {

        try {
            const job = JobSchema.parse(req.body);
            const updatedJob = await this.jobService.createJob(job);
            if (!updatedJob)
                throw new Error("Failed to create job");

            res.status(200).json("Job created successfully");
        } catch (error) {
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


