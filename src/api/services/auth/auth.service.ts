import { Prisma } from "@prisma/client";
import prisma from "@/libs/prisma";
import bcrypt from "bcrypt";

export class AuthService {
    async Register(create: Prisma.UserUncheckedCreateInput) {
        if (!create.univ_email || !create.password) {
            throw new Error("Email and password are required");
        }

        // Hash the password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(create.password, saltRounds);

        // if (create.univ_email) {
        //     const userExists = await prisma.user.findUnique({
        //         where: {
        //             // TODO: Fix this
        //             univ_email: create.univ_email,
        //         },
        //     });
        //
        //     if (userExists) {
        //         throw new Error("Email already exists");
        //     }
        // }

        if (create.id_group) {
            const groupExists = await prisma.group.findUnique({
                where: {
                    id_group: create.id_group
                },
            });

            if (!groupExists) {
                throw new Error(`Invalid 'id_group': Group does not exist.`);
            }
        }

        return prisma.user.create({
            data: {
                ...create,
                password: hashedPassword,
            },
        });
    }
}
