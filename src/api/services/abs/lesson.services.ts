import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Absence, Lesson } from "@prisma/client"

export class LessonAbsService {

    async findAll(): Promise<Lesson[]> {
        return await prisma.lesson.findMany({})
    }

    async findById(id: string): Promise<Lesson | null> {
        if (!checkStringNotEmpty(id)) return null
        return await prisma.lesson.findUnique({
            where: { id_lesson: id },
        })
    }

    async findByClassAndDate(id_class: string, start_date: Date, end_date: Date): Promise<Lesson[] | null> {
        if (!checkStringNotEmpty(id_class)) return null
        const classData = await prisma.class.findUnique({
            where: { id_class: id_class },
        });

        if (!classData) return null
        return await prisma.lesson.findMany({
            where: {
                class_id: id_class,
                start_date: start_date,
                end_date: end_date
            }
        })
    }

}