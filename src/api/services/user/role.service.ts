import prisma from "@/libs/prisma";
import { Prisma, User } from "@prisma/client";

export class RoleService {

    async createRole(name: string, creatorId: string, access: Array<string>): Promise<boolean> {
        try{
            await prisma.$transaction(async (prisma) => {
                const createdRole = await prisma.role.create({
                    data: {
                        role_name: name,
                        created_by_user_id: creatorId,
                        updated_by_user_id: creatorId,
                    },
                });
        
                const accessData = access.map((accessId) => ({
                    access_id: accessId,
                    role_id: createdRole.id_role,
                    created_by_user_id: creatorId,
                    updated_by_user_id: creatorId,
                }));
        
                await prisma.role_access.createMany({
                    data: accessData,
                });
            });
            return true;
        }
        catch{
            return false
        }
        
    }
    
    async delRole(id_role_todelete: string): Promise<boolean> {
        try{
            await prisma.$transaction(async (prisma) => {
                await prisma.role_access.deleteMany({
                    where: {
                        role_id: id_role_todelete,
                    },
                }),

                await prisma.role.delete({
                    where: {
                        id_role: id_role_todelete,
                    },
                })
            });

            return true;
        }
        catch{
            return false
        }
    }

    async getRole(id_role: string): Promise<string> {
        try {
            const role = await prisma.role.findUnique({
                select:{
                    role_name: true
                },
                where: {
                    id_role: id_role
                }
            })

            if(role){
                return role.role_name;
            }
            else{
                throw new Error;
            }
        }
        catch(error) {
            throw error;
        }
    }
}
    