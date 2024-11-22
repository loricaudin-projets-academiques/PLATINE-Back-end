import prisma from "@/libs/prisma"
import { Prisma, Event } from "@prisma/client"
import logger from "@/utils/logger"

export class EventService {
    async create(event: Prisma.EventCreateInput): Promise<boolean> {
        try {
            await prisma.event.create({ data: event })
            return true
        } catch (error) {
            logger.error('Failed to create event', { error })
            return false
        }
    }

    async findById(id: string): Promise<Event | null> {
        return await prisma.event.findUnique({
            where: { id_event: id },
            include: {
                mails: true
            }
        })
    }
}

export default new EventService()