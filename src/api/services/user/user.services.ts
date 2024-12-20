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

    
}
