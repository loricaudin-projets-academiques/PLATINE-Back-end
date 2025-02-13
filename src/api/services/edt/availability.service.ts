import prisma from "@/libs/prisma";
import { Prisma } from "@prisma/client";

export class AvailabilityService {
    async Create(create: Prisma.AvailabilityUncheckedCreateInput): Promise<Boolean>{
        try{
            const newAvailibility = await prisma.availability.create({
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
    async CreateMany(create: Prisma.AvailabilityUncheckedCreateInput[]): Promise<Boolean>{
        try{
            const newAvailibility = await prisma.availability.createMany({
                data: create,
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

    async GetByUserSemestre(user_id: string, semester_id: string){
        try{
            const availabilityList = await prisma.availability.findMany({
                select:{
                    id_availability: true,
                    status: true,
                    priority: true,
                    day: true,
                    start_hour: true,
                    end_hour: true
                },
                where:{
                    user_id: user_id,
                    semester_id: semester_id
                }
            })
            if(availabilityList){
                return availabilityList
            }
            else{
                return []
            }
        }
        catch(error){
            throw error;
        }
    }

    async GetBySemestre(semester_id: string) {
        try{
            const availabilityList = await prisma.availability.findMany({
                select:{
                    id_availability: true,
                    status: true,
                    priority: true,
                    day: true,
                    start_hour: true,
                    end_hour: true,
                    user:{
                        select:{
                            id_user: true,
                            last_name: true,
                            first_name: true
                        }
                    }
                },
                where:{
                    semester_id: semester_id
                },
                orderBy: [
                    {
                        user:{
                            last_name: 'asc',
                        }
                    },
                    {
                        user:{
                            first_name: 'asc'
                        }
                    },
                    {
                        day: 'asc'
                    },
                    {
                        start_hour: 'asc'
                    }
                ]               
               
            })
            if(availabilityList){
                return availabilityList
            }
            else{
                return []
            }
        }
        catch(error){
            throw error;
        }
    }

    async Update(update: Prisma.AvailabilityUncheckedUpdateInput){
        try{
            const updateAvailability = await prisma.availability.update({
                data:{
                    semester_id: update.semester_id,
                    status: update.status,
                    priority: update.priority,
                    day: update.day,
                    start_hour: update.start_hour,
                    end_hour: update.end_hour,
                    updated_by_user_id : update.updated_by_user_id,
                    updated_date: new Date()
                },
                where:{
                    id_availability: update.id_availability as string
                }
            })
            if(updateAvailability){
                return true
            }
            else{
                return false
            }
        }
        catch {
            return false
        }
    }
}