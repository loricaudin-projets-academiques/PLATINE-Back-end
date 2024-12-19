import prisma from "@/libs/prisma";
import { Prisma } from "@prisma/client";

export class AvailabilityService {
    async Create(create: Prisma.AvailabilityCreateInput): Promise<Boolean>{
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
}