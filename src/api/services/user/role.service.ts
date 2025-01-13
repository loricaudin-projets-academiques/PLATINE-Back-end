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

    async updateRole(id_role_toUpdate: string, new_role_name: string, new_modifier: string, access_to_delete: Array<string>, new_access: Array<string>): Promise<boolean> {
        try{
            await prisma.$transaction(async (prisma) => {
                await prisma.role.update({
                    where: {
                        id_role: id_role_toUpdate
                    },
                    data: {
                        role_name: new_role_name,
                        updated_by_user_id: new_modifier,
                    },
                });
                
                const createdata = new_access.map((accessId) => ({
                    access_id: accessId,
                    role_id: id_role_toUpdate,
                    created_by_user_id: new_modifier,
                    updated_by_user_id: new_modifier,
                }))

                await prisma.role_access.deleteMany({
                    where: {
                        access_id: { in:access_to_delete },
                        role_id: id_role_toUpdate
                    }
                })
                
                await prisma.role_access.createMany({
                    data: createdata
                })
            })
            return true;
        }
        catch{
            return false
        }
    }
}
    