import { User } from "@prisma/client";
import prisma from "@/libs/prisma";

export class UserService {
    async GetListUsers() {
        
        const users: User[] = await prisma.user.findMany({});

        return users;
    }
}
