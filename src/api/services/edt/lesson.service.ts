import { Prisma } from "@prisma/client";
import prisma from "@/libs/prisma";
import { error } from "console";

export class LessonService{
    
    async Create(create: Prisma.LessonUncheckedCreateInput){
        try{
            const newLesson = await prisma.lesson.create({
                data: create
            })
            if(newLesson){
                return newLesson;
            }
            else{
                throw error();
            }
        }
        catch(error){
            console.log(error);
            throw error
        }
    }
    
    //ressourceid
    //heure d
    //heure fin
    //classe
    //prof
    //nom

    async GetByParams(start_date: Date, end_date: Date, class_id: string, teacher_id: string){
        try{
            const lesson = await prisma.lesson.findFirst({
                where:{
                    start_date: start_date,
                    end_date: end_date,
                    teacher_id: teacher_id,
                    class_id: class_id
                }
            })
            return lesson;
        }
        catch(error){
            console.log(error)
            return error;
        }
    }

}