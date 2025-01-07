import prisma from "@/libs/prisma";
import { Prisma, User } from "@prisma/client";

export class RoleService {
    constructor(){}
    async createRole(name:string,creatorid:string,access: Prisma):Promise<void>{
        let createdrole=await prisma.role.create({
            data: {
                role_name: name,
                created_by_user_id: creatorid,
                updated_by_user_id: creatorid,
            }
        });
        let data=Array();
        access.forEach(element => {
            data.push({
                access_id:element,
                role_id:createdrole.id_role,
                created_by_user_id:creatorid,
                updated_by_user_id:creatorid
            })
        });
        console.info(data);
        let newroleList: 
        await prisma.role_access.createMany({
            data:
        })

        /*access.forEach(element => {
            prisma.role_access.create({
                data: {
                    access_id: element,
                    role_id: createdrole.id_role,
                    created_by_user_id: creatorid,
                    updated_by_user_id: creatorid
                }
            });
            console.log("test");
        });*/
    }
}