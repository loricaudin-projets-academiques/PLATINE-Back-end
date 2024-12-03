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

    async createJob(jobData: Prisma.JobCreateInput): Promise<boolean> {
        try {
            await prisma.job.create({ data: jobData })
            logger.info('Job created successfully')
            return true
        } catch (error) {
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

    async createJobOffer(offerData: Prisma.Job_offerCreateInput): Promise<boolean> {
        try {
            await prisma.job_offer.create({ data: offerData })
            logger.info('Job offer created successfully')
            return true
        } catch (error) {
            logger.error('Failed to create job offer', { error })
            return false
        }
    }

    async findJobOffersByCompany(companyId: string): Promise<Job_offer[]> {
        if (!checkStringNotEmpty(companyId)) return []
        return await prisma.job_offer.findMany({
            where: { company_id: companyId },
            include: {
                company: true,
                applications: true,
                jobs: true
            }
        })
    }

    async createApplication(applicationData: Prisma.ApplicationCreateInput): Promise<boolean> {
        try {
            await prisma.application.create({ data: applicationData })
            logger.info('Application created successfully')
            return true
        } catch (error) {
            logger.error('Failed to create application', { error })
            return false
        }
    }

    async updateApplicationStatus(id: string, status: string): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.application.update({
                where: { id_application: id },
                data: { 
                    status,
                    updated_date: new Date()
                }
            })
            return true
        } catch (error) {
            logger.error('Failed to update application status', { error })
            return false
        }
    }

    async createDefense(defenseData: Prisma.DefenseCreateInput): Promise<boolean> {
        try {
            await prisma.defense.create({ data: defenseData })
            logger.info('Defense created successfully')
            return true
        } catch (error) {
            logger.error('Failed to create defense', { error })
            return false
        }
    }

    async addUserToDefense(userDefenseData: Prisma.User_defenseCreateInput): Promise<boolean> {
        try {
            await prisma.user_defense.create({ data: userDefenseData })
            logger.info('User added to defense successfully')
            return true
        } catch (error) {
            logger.error('Failed to add user to defense', { error })
            return false
        }
    }

    async findDefensesByJob(jobId: string): Promise<Defense[]> {
        if (!checkStringNotEmpty(jobId)) return []
        return await prisma.defense.findMany({
            where: { job_id: jobId },
            include: {
                user_defenses: {
                    include: {
                        user: true
                    }
                }
            }
        })
    }

    async findApplicationsByUser(userId: string): Promise<Application[]> {
        if (!checkStringNotEmpty(userId)) return []
        return await prisma.application.findMany({
            where: { user_id: userId },
            include: {
                job_offer: true
            }
        })
    }

    async findJobsByTutor(tutorId: string): Promise<Job[]> {
        if (!checkStringNotEmpty(tutorId)) return []
        return await prisma.job.findMany({
            where: { tutor_id: tutorId },
            include: {
                user: true,
                company: true,
                job_offer: true
            }
        })
    }
}

export default new JobService()