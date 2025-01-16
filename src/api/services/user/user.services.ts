import { User } from "@prisma/client";
import prisma from "@/libs/prisma";

export class UserService {
    async GetListUsers(filter: any) {
        
        console.log("Filtre des utilisateurs (pas encore fonctionnel) : " + filter);

        const users: User[] = await prisma.user.findMany({});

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
