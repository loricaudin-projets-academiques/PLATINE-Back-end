import prisma from "@/libs/prisma";
import { error } from "console";

export class GroupService {
    async getByParam(group_name: string, semester_id: string) {
        try {
            const group = await prisma.group.findFirst({
                where: {
                    semester_id: semester_id,
                    group_name: group_name
                }
            });
            return group;
        } catch(error) {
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