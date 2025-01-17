import prisma from "@/libs/prisma"
import { Prisma, Notification, Notification_status } from "@prisma/client"
import logger from "@/utils/logger"

export class NotificationService {
    async create(notification: Prisma.NotificationCreateInput): Promise<boolean> {
        try {
            await prisma.notification.create({ data: notification })
            return true
        } catch (error) {
            logger.error('Failed to create notification', { error })
            return false
        }
    }

    async findByUserId(userId: string): Promise<Notification[]> {
        return await prisma.notification.findMany({
            where: { user_id: userId },
            orderBy: {
                created_date: 'desc'
            }
        })
    }

    async updateStatus(id: string, status: Notification_status): Promise<boolean> {
        try {
            await prisma.notification.update({
                where: { id_notification: id },
                data: { 
                    status,
                    updated_date: new Date()
                }
            })
            return true
        } catch (error) {
            logger.error('Failed to update notification status', { error })
            return false
        }
    }
}

export default new NotificationService()