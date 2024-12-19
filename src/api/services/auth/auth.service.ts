import { Prisma } from "@prisma/client";
import prisma from "@/libs/prisma";
import bcrypt from "bcrypt";

export class AuthService {
    async Register(create: Prisma.UserUncheckedCreateInput) {
        if (!create.univ_email || !create.password) {
            throw new Error("Email and password are required");
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(create.univ_email)) {
            throw new Error("Invalid email format");
        }

        if (create.password.length < 8) {
            throw new Error("Password must be at least 8 characters long");
        }

        const hasUpperCase = /[A-Z]/.test(create.password);
        const hasLowerCase = /[a-z]/.test(create.password);
        const hasNumber = /\d/.test(create.password);
        const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(create.password);

        if (!hasUpperCase || !hasLowerCase || !hasNumber || !hasSpecialChar) {
            throw new Error("Password must contain at least one uppercase letter, lowercase letter, number, and special character");
        }

        // Hash the password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(create.password, saltRounds);

        if (create.identifier) {
            const userExists = await prisma.user.findUnique({
                where: {
                    identifier: create.identifier,
                },
            });

            if (userExists) {
                throw new Error("Identifier already exists");
            }
        }

        if (create.univ_email) {
            const userExists = await prisma.user.findUnique({
                where: {
                    univ_email: create.univ_email,
                },
            });

            if (userExists) {
                throw new Error("Email already exists");
            }
        }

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
