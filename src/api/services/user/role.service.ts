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

                await prisma.user_role.deleteMany({
                    where: {
                        role_id: id_role_todelete,
                    }
                })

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

    async updateRole(name: string, creatorId: string, access: Array<string>, modified_role_id: string): Promise<boolean> {
        try{
            await prisma.$transaction(async (prisma) => {
                await prisma.role.update({
                    where: {
                        id_role: modified_role_id,
                    },
                    data: {
                        role_name: name,
                        updated_by_user_id: creatorId,
                    },
                });

                await prisma.role_access.deleteMany({
                    where: {
                        role_id: modified_role_id
                    }
                })

                const accessData = access.map((accessId) => ({
                    access_id: accessId,
                    role_id: modified_role_id,
                    created_by_user_id: creatorId,
                    updated_by_user_id: creatorId,
                }));
    
                await prisma.role_access.createMany({
                    data: accessData,
                });

                /*let access_list_in_db = await prisma.role_access.findMany({
                    where: {
                        role_id:{
                            equals: modified_role_id
                        }
                    },
                    select: {
                        access_id: true,
                    }
                })
                if(access_list_in_db != null){
                    let i=0,j=0;
                    while(i<access.length){
                        let found=false;
                        while(j<access_list_in_db.length && found==false){
                            if(access[i]===access_list_in_db[j].access_id){
                                found=true;
                                access.splice(i,1)[0];
                                access_list_in_db.splice(j,1);
                            }
                            else{
                                j++;
                            }
                        }
                        if(!found){
                            i++;
                        }
                    }

                    if(access_list_in_db.length!=0){
                        let deleteData:Array<string>=[];
                        access_list_in_db.forEach((accessid) => (
                            deleteData.push(accessid.access_id)
                        ));
                        prisma.role_access.deleteMany({
                            where:{
                                role_id: modified_role_id,
                                access_id:{
                                    in: deleteData
                                }
                            }
                        })
                    }
                }

                if(access.length!=0){
                    const accessData = access.map((accessId) => ({
                        access_id: accessId,
                        role_id: modified_role_id,
                        created_by_user_id: creatorId,
                        updated_by_user_id: creatorId,
                    }));
        
                    await prisma.role_access.createMany({
                        data: accessData,
                    });
                }*/
            });
            
            return true;
        }
        catch{
            return false;
        }
    }
}
    