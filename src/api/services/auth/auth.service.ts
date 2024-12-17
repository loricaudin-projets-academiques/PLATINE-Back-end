import { Prisma } from "@prisma/client";
import prisma from "@/libs/prisma";

export class AuthService {
    async Register(create: Prisma.UserUncheckedCreateInput) {
        return prisma.user.create({
            data: create,
        });
    }

}
