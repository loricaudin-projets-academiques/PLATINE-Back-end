import prisma from "@/libs/prisma";
import { Prisma } from "@prisma/client";

export class AvailabilityService {
    async Create(create: Prisma.AvailabilityUncheckedCreateInput): Promise<Boolean>{
        try{
            console.log(create)
            const newAvailibility = await prisma.availability.create({
                data: {
                 status: create.status,
                 start_hour: create.start_hour,
                 end_hour: create.end_hour,
                 priority: create.priority,
                 day: create.day,
                 user_id: create.user_id,
                 created_by_user_id: create.created_by_user_id,
                 updated_by_user_id: create.updated_by_user_id
                }
            })
            if(newAvailibility){
                return true;
            }
            else{
                return false
            }
        }
        catch(error){
            console.log(error)
            return false
        }
    }
    async CreateMany(create: Prisma.AvailabilityUncheckedCreateInput[]): Promise<Boolean>{
        try{
            console.log(create)
            const newAvailibility = await prisma.availability.createMany({
                data: create
            })
            if(newAvailibility){
                return true;
            }
            else{
                return false
            }
        }
        catch(error){
            console.log(error)
            return false
        }
    }

    async GetByUser(id: string){
        try{
            const request = await prisma.availability.findMany({
                
            })
        }
        catch(error){
            throw error;
        }
    }
}