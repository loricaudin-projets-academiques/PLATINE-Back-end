import { JobService } from "@/api/services/stag-alternance/job.service";
import { JobSchema } from "@/types/stag-alt/joboffer.shema";
import { Job, Prisma } from "@prisma/client";
import { Request, Response } from "express";

export class JobController {
    constructor(private jobService: JobService) { }

    addJob = async (req: Request, res: Response) => {
        const job = JobSchema.parse(req.body);
        try {
            const updatedJob = await this.jobService.createJob(job);
            res.status(200).json(updatedJob);
        } catch (error) {
            res.status(400).json({ message: error });
        }
    }

}


