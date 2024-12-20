import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import logger from "@/utils/logger"
import { Prisma, Job, Job_offer, Application, Defense, User_defense } from "@prisma/client"

export class JobService {
    async findJobById(id: string): Promise<Job | null> {
        if (!checkStringNotEmpty(id)) return null
        return await prisma.job.findUnique({
            where: { id_job: id },
            include: {
                user: true,
                company: true,
                job_offer: true,
                tutor: true,
                defenses: true
            }
        })
    }

    async createJob(jobData: Prisma.JobUncheckedCreateInput): Promise<boolean> {
        try {
            await prisma.job.create({ data: jobData })
            logger.info('Job created successfully')
            return true
        } catch (error) {
            console.log(error)
            logger.error('Failed to create job', { error })
            return false
        }
    }

    async updateJob(id: string, jobData: Partial<Job>): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            const updated = await prisma.job.update({
                where: { id_job: id },
                data: {
                    ...jobData,
                    updated_date: new Date()
                }
            })
            return !!updated
        } catch (error) {
            logger.error('Failed to update job', { error })
            return false
        }
    }
}

export default new JobService()