import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Absence, Lesson } from "@prisma/client"
import { group } from "console"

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

    async findByClassAndDate(id_group: string, start_date: Date, end_date: Date): Promise<Lesson[] | null> {
        if (!checkStringNotEmpty(id_group)) return null
        const groupData = await prisma.group.findUnique({
            where: { id_group: id_group },
        });
        console.log(groupData);
        if (!groupData) return null
        return await prisma.lesson.findMany({
            where: {
                Lesson_group:{
                    some: {
                        group_id: id_group,
                    }
                },
                start_date: start_date,
                end_date: end_date
            }
        })
    }

}