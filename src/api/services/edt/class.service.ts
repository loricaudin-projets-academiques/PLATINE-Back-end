import prisma from "@/libs/prisma";
import { Prisma } from "@prisma/client";
import { error } from "console";

export class ClassService {

    async Create(create: Prisma.ClassUncheckedCreateInput): Promise<Boolean>{
        try{
            const newClass = await prisma.class.create({
                data: create
            });
            if(newClass){
                return true;
            }
            else{
                return false;
            };
        }
        catch(error){
            console.log(error);
            return false;
        }
    }

    async GetByParam(name: string, semester_id: string){
        try{
            const response = await prisma.class.findFirst({
                where:{
                    class_name: name,
                    semester_id: semester_id
                }
            })

            return response
        }
        catch(error){
            throw error;
        }
    }

    // async Get(id: string){
    //     try{
    //         const class = await prisma.class.findUnique({
    //             select:{

    //             },
    //             where:{
    //                 id_class: id
    //             }
    //         })
    //     }
    // }
}