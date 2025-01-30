import prisma from "@/libs/prisma";
import { error } from "console";

export class GroupService {
    async getByParam(group_name: string, class_id: string){
        try{
            const group = await prisma.group.findFirst({
                where:{
                    class_id: class_id,
                    group_name: group_name
                }
            })
            if(group){
                return group
            }
            else{
                throw error();
            }
        }
        catch(error){
            throw error;
        }
    }
    async getByResourceCode(resourceCode: number){
        try{
            const group = await prisma.group.findFirst({
                where:{
                    resourceCode: resourceCode
                }
            })
            return group
        }
        catch(error){
            throw error;
        }
    }
}