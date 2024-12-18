import prisma from "@/libs/prisma";
import { Prisma, status } from "@prisma/client";
import { error } from "console";

export class RequestService {

    async Create(create: Prisma.RequestUncheckedCreateInput){
        try{
            const newRequest = await prisma.request.create({
                data:{
                    sender_id :create.sender_id,
                    receiver_id: create.receiver_id,
                    old_lesson_id: create.old_lesson_id,
                    new_lesson_id: create.new_lesson_id,
                    message: create.message,
                    status: create.status,

                    created_by_user_id: create.created_by_user_id,
                    updated_by_user_id: create.updated_by_user_id
                }
            })
            if(newRequest){
                return true
            }
            else{
                return false
            }
        }
        catch(error){
            console.log(error);
            return false;
        }
    }
    async GetByUser(id: string ){
        try{
            const requests = await prisma.request.findMany({
                select:{
                    id_request: true,
                    sender_id: true,
                    status: true,
                    message: true,
                    sender:{
                        select:{
                            first_name: true,
                            last_name: true 
                        }
                    },
                    old_lesson:{
                        select:{
                            id_lesson: true,
                            start_date: true,
                            end_date: true,
                            room: true,
                            Lesson_group: {
                                select: {
                                    group: {
                                        select: {
                                            group_name: true
                                        }
                                    }
                                }
                            }
                        }
                    },
                    new_lesson:{
                        select:{
                            id_lesson: true,
                            start_date: true,
                            end_date: true,
                            room: true,
                            Lesson_group: {
                                select: {
                                    group: {
                                        select: {
                                            group_name: true
                                        }
                                    }
                                }
                            }
                        }
                    },


                },
                where:{
                    receiver_id: id
                }
            })
            if(requests){
                return requests
            }
            else{
                throw error();
            }
        }
        catch (error){
            console.log(error);
            throw error;
        }
    }
    async UpdateStatus(id:string, status: status){
        try{
            const request = await prisma.request.update({
                data:{
                    status:status
                },
                where:{
                    id_request: id
                }   
            })

            if(request){
                return true;
            }
            else{
                return false;
            }
        }
        catch (error){
            console.log(error)
            return false;
        }
    }
    async GetForCreateTicket(id: string){
        try{
            
            const res = await prisma.request.findUnique({ //TODO A tiper
                select:{
                    old_lesson_id: true,
                    new_lesson_id: true,
                    sender_id: true
                },
                where:{
                    id_request: id
                }
            })
            if(res){
                return res;
            }
            else{
                throw error();
            }
        }
        catch(error){
            console.log(error);
            throw error;
        }
    }
}