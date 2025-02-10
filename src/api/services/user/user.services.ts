import { User } from "@prisma/client";
import prisma from "@/libs/prisma";

export class UserService {

    async GetListUsers() {

        const users: User[] = await prisma.user.findMany({});

        for(let user of users) {
            user.password = ""
        }

        return users;
    }

    async GetListUsersByRole(role: string) {
        
        const users: User[] = await prisma.user.findMany({
            where: {
                user_role: {
                    some: {
                        role: {
                            role_name: role
                        }
                    }
                }
            },
            include: {
                user_role: {
                    include: {
                        role: true
                    }
                }
            }
        });

        for(let user of users) {
            user.password = ""
        }

        return users;
    }

    async GetListStudentUsersByGroup(group: string) {
        
        const users: User[] = await prisma.user.findMany({
            where: {
                OR: [
                    {
                        group: {
                            all_parent_groups: {
                                some: {
                                    group_name: group
                                }
                            }
                        }
                    },
                    {
                        group: {
                            group_name: group
                        }
                    }
                ]
                
            },
            include: {
                group: true
            }
        });

        for(let user of users) {
            user.password = ""
        }

        return users;
    }

    async GetUser(idUser: string) {
        
        const user: User | null = await prisma.user.findUnique({
            where: {
                id_user: idUser
            }
        })

        if(user != null) {
            return user;
        } else {
            throw "L'utilisateur est introuvable"
        }
    }

    async GetUserByName(first_name: string, last_name: string){
        try{
            const user = await prisma.user. findFirst({
                where:{
                    first_name: first_name,
                    last_name :last_name
                }
            })
            
            return user
        }
        catch(error){
            throw error;
        }
        
    }

    async delUser(id_user_todelete: string): Promise<boolean> {
        try{
            await prisma.$transaction(async (prisma) => {
                await prisma.user_role.deleteMany({
                    where: {
                        user_id: id_user_todelete,
                    },
                }),

                await prisma.user.delete({
                    where: {
                        id_user: id_user_todelete,
                    },
                })
            });

            return true;
        }
        catch{
            return false
        }
    }
}
