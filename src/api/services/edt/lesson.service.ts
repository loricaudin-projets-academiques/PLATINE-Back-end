import { Prisma } from "@prisma/client";
import prisma from "@/libs/prisma";
import { error } from "console";

export class LessonService {

    async Create(create: Prisma.LessonUncheckedCreateInput) {
        try {
            const newLesson = await prisma.lesson.create({
                data: create
            })
            if (newLesson) {
                return newLesson;
            }
            else {
                throw error();
            }
        }
        catch (error) {
            console.log(error);
            throw error
        }
    }

    async GetByParams(start_date: Date, end_date: Date, teacher_id: string) {
        try {
            const lesson = await prisma.lesson.findFirst({
                where: {
                    start_date: start_date,
                    end_date: end_date,
                    teacher_id: teacher_id,
                }
            })
            return lesson;
        }
        catch (error) {
            console.log(error)
            return error;
        }
    }

    async GetLessonByDate(startDate: Date, endDate: Date) {
        try {
            const lesson = await prisma.lesson.findMany({
                select: {
                    ade_id: true,
                    id_lesson: true,
                    comment: true,
                },
                where: {
                    NOT: {
                        ade_id: null
                    },
                    OR: [
                        { start_date: { gte: startDate, lte: endDate } },
                        { end_date: { gte: startDate, lte: endDate } }
                    ]
                }
            })
            return lesson;
        }
        catch (error) {
            throw error;
        }
    }

    async GetByAdeId(ade_id: string) {
        try {
            const lesson = await prisma.lesson.findFirst({
                where: {
                    ade_id: ade_id
                }
            })
            if (lesson) {
                return lesson
            }
            return null;
        }
        catch (error) {
            return error;
        }
    }

    async updateCom(id: string, com: string | null) {
        try {
            const lesson = await prisma.lesson.update({
                data: {
                    comment: com
                },
                where: {
                    id_lesson: id
                }
            })
            if(lesson){
                return lesson;
            }
        }
        catch(error){
            throw error
        }
    }

}