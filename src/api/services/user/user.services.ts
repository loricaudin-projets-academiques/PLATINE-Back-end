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
}
