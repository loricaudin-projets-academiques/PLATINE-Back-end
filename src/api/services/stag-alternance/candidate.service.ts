import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Candidate_info } from "@prisma/client"
import logger from "@/utils/logger"

export class CandidateInfoService {
    async findById(id: string): Promise<Candidate_info | null> {
        if (!checkStringNotEmpty(id)) return null
        return await prisma.candidate_info.findUnique({
            where: { id_candidate_info: id },
            include: {
                user: true
            }
        })
    }

    async findByUserId(userId: string): Promise<Candidate_info | null> {
        if (!checkStringNotEmpty(userId)) return null
        return await prisma.candidate_info.findFirst({
            where: { user_id: userId }
        })
    }

    async create(candidateInfo: Prisma.Candidate_infoUncheckedCreateInput): Promise<boolean> {
        try {
            await prisma.candidate_info.create({ data: candidateInfo })
            logger.info('Candidate info created successfully')
            return true
        } catch (error) {
            logger.error('Failed to create candidate info', { error })
            return false
        }
    }

    async update(id: string, data: Partial<Candidate_info>): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.candidate_info.update({
                where: { id_candidate_info: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            })
            return true
        } catch (error) {
            logger.error('Failed to update candidate info', { error })
            return false
        }
    }

    async delete(id: string): Promise<boolean> {
        if (!checkStringNotEmpty(id)) return false
        try {
            await prisma.candidate_info.delete({
                where: { id_candidate_info: id }
            })
            logger.info('Candidate info deleted successfully')
            return true
        } catch (error) {
            logger.error('Failed to delete candidate info', { error })
            return false
        }
    }

    async updateCV(id: string, cvPath: string): Promise<boolean> {
        if (!checkStringNotEmpty(id) || !checkStringNotEmpty(cvPath)) return false
        try {
            await prisma.candidate_info.update({
                where: { id_candidate_info: id },
                data: {
                    cv: cvPath,
                    updated_date: new Date()
                }
            })
            return true
        } catch (error) {
            logger.error('Failed to update CV', { error })
            return false
        }
    }
}

export default new CandidateInfoService()