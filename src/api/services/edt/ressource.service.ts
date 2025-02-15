import prisma from "@/libs/prisma";
import { GroupRessourceType, UserRessourceType } from "@/types/edt/ressource.types";
import { User } from "@prisma/client";

export class RessourceService {

    async GetGroupRessource(): Promise<GroupRessourceType[]>{
        try{
            const response = await prisma.group.findMany({
                select:{
                    id_group: true,
                    group_name: true,
                    resourceCode: true,
                },
                where:{
                    NOT:{
                        resourceCode: null
                    }
                }
            });

            const filteredResponse: GroupRessourceType[] = response.map(item => ({
                id_group: item.id_group,
                group_name: item.group_name,
                resourceCode: item.resourceCode as number, 
            }));

            return filteredResponse
        }
        catch(error){
            throw error;
        }
    }

    async GetUserRessource(): Promise<UserRessourceType[]>{
        try{
            const response = await prisma.user.findMany({
                select: {
                    id_user: true,
                    first_name: true,
                    last_name: true,
                    resourceCode: true ,
                },
                where:{
                    NOT:{
                        resourceCode: null
                    }
                }
            });

            const filteredResponse: UserRessourceType[] = response.map(item => ({
                id_user: item.id_user,
                first_name: item.first_name,
                last_name: item.last_name,
                resourceCode: item.resourceCode as number, 
            }));

            return filteredResponse
        }
        catch(error){
            throw error;
        }
    }
    async GetResourceByUser(id_user: string):Promise<number | null>{
        try{
            const response = await prisma.user.findUnique({
                select: {
                    resourceCode: true ,
                },
                where:{
                    id_user: id_user
                    
                }
            });

            if(response){
                return response.resourceCode
            }
            else{
                return null
            }
            
        }
        catch(error){
            throw error;
        }
    }

    async GetTeacherRessource(): Promise<UserRessourceType[]>{
        try{
            const response = await prisma.user.findMany({
                select:{
                    id_user: true,
                    first_name: true,
                    last_name: true,
                    resourceCode: true,
                },
                where:{
                    NOT:{
                        resourceCode: null
                    },
                    user_role: {
                        some:{
                            role:{
                                role_name:'Teacher'
                            }
                        }
                    }}
            })

            const filteredResponse: UserRessourceType[] = response.map(item => ({
                id_user: item.id_user,
                first_name: item.first_name,
                last_name: item.last_name,
                resourceCode: item.resourceCode as number, 
            }));

            return filteredResponse
        }
        catch(error){
            throw error;
        }
    }

    async GetRoomRessource() : Promise<any[]> {
        try{
            const response: any[] = await prisma.room.findMany({
                select:{
                    id_room: true,
                    name: true,
                    resourceCode: true
                }
            })
            return response
        }
        catch(error){
            throw error;
        }
    }
}