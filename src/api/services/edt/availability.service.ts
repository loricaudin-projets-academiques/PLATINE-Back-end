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

    async GetByUserSemestre(user_id: string, semester: number, year: number){
        try{
            const availabilityList = await prisma.availability.findMany({
                select:{
                    id_availability: true,
                    status: true,
                    priority: true,
                    day: true,
                    comment: true,
                    start_hour: true,
                    end_hour: true
                },
                where:{
                    user_id: user_id,
                    semester: semester,
                    year: year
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

    async GetBySemestre(semester: number, year: number) {
        try{
            const availabilityList = await prisma.availability.findMany({
                select:{
                    id_availability: true,
                    status: true,
                    priority: true,
                    day: true,
                    start_hour: true,
                    comment: true,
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
                    semester: semester,
                    year: year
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

    async UpdateMany(updates: Prisma.AvailabilityUncheckedUpdateInput[]) {
        try {
            const updatePromises = updates.map((update) =>
                prisma.availability.updateMany({
                    data: {
                        status: update.status,
                        priority: update.priority,
                        start_hour: update.start_hour,
                        end_hour: update.end_hour,
                        comment: update.comment,
                        updated_by_user_id: update.updated_by_user_id,
                        updated_date: new Date(),
                    },
                    where: {
                        id_availability: update.id_availability as string,
                    },
                })
            );
    
            await Promise.all(updatePromises);
            return true;
        } catch (error) {
            console.error("Erreur lors de la mise à jour des disponibilités :", error);
            return false;
        }
    }
    
}