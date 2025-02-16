import { Prisma, User } from "@prisma/client";
import prisma from "@/libs/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { Response, Request } from "express";

export class AuthService {
    async Register(create: Prisma.UserUncheckedCreateInput, req: Request): Promise<User> {
        if (!create.univ_email || !create.password) {
            throw new Error("Email and password are required");
        }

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

        const emailRegex = /^[^\s@]+@(?:etu\.univ-lyon1\.fr|[^\s@]+\.[^\s@]+)$/;
        if (!emailRegex.test(create.univ_email)) {
            throw new Error("Invalid email format : " + create.univ_email);
        }

        if (!create.first_name) {
            throw new Error("First name is required");
        }

        if (!create.last_name) {
            throw new Error("Last name is required");
        }

        if (new Date(create.birth_date).getFullYear() == 1000) {
            throw new Error("Birth date is required");
        }

        if (create.password.length < 8) {
            throw new Error("Password must be at least 8 characters long");
        }

        const hasUpperCase = /[A-Z]/.test(create.password);
        const hasLowerCase = /[a-z]/.test(create.password);
        const hasNumber = /\d/.test(create.password);
        const hasSpecialChar = /[!@#$%^&*()_,.?":{}|<>]/.test(create.password);

        if (!hasUpperCase || !hasLowerCase || !hasNumber || !hasSpecialChar) {
            throw new Error("Password must contain at least one uppercase letter, lowercase letter, number, and special character");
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

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(create.password, saltRounds);

        create.created_by_user_id = req.user.id_user;

        return prisma.user.create({
            data: {
                ...create,
                password: hashedPassword,
            },
        });
    }

    async Login(identifierOrEmail: string, password:string, req: Request, res: Response): Promise<{
        accessToken: string;
        refreshToken: string;
    }> {

        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifierOrEmail);

        const user = await prisma.user.findUnique({
            where: isEmail
                ? { univ_email: identifierOrEmail }
                : { identifier: identifierOrEmail },
        });

        if (!user) {
            throw new Error("Invalid credentials");
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            throw new Error(`Invalid credentials 2 : ${password}, ${user.password}, ${bcrypt.compareSync(password, user.password)}`);
        }

        const accessToken = jwt.sign({
            userId: user.id_user,
            email: user.univ_email,
        }, process.env.PLATINE_API_KEY || "secret", {
            expiresIn: "6h"
        });

        const refreshToken = jwt.sign(
            {
                userId: user.id_user,
                email: user.univ_email,
            },
            process.env.PLATINE_API_KEY || "secret",
            {
                expiresIn: "7d",
            }
        );

        res.cookie("accessToken", accessToken, {
            secure: true,
            sameSite: "strict",
            maxAge: 6 * 60 * 60 * 1000,
        })

        res.cookie("refreshToken", refreshToken, {
            secure: true,
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000,
        })

        req.user = user;

        return {
            accessToken,
            refreshToken
        }
    }

    async refreshTokenFromCookie(req: Request): Promise<{ accessToken: string }> {
        const { refreshToken } = req.cookies;

        if (!refreshToken) {
            throw new Error("No refresh token provided");
        }

        try {
            const decodedToken = jwt.verify(refreshToken, process.env.PLATINE_API_KEY || "secret") as { userId: string };
            const user = await prisma.user.findUnique({
                where: {
                    id_user: decodedToken.userId,
                }
            });

            if (!user) {
                throw new Error("Invalid refresh token");
            }

            const newAccessToken = jwt.sign({
                userId: user.id_user,
                email: user.univ_email,
            }, process.env.PLATINE_API_KEY || "secret", {
                expiresIn: "1h"
            });

            return {
                accessToken: newAccessToken
            }
        } catch (error) {
            throw new Error("Invalid or expired refresh token");
        }
    }

    async Logout(req: Request, res: Response): Promise<void> {
        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
        });

        res.clearCookie("accessToken", {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
        })

    }

    async fetchCurrentUser(req: Request): Promise<any> {
        const { accessToken } = req.cookies;

        if (!accessToken) {
            throw new Error("No access token provided");
        }

        const decodedToken = jwt.verify(accessToken, process.env.PLATINE_API_KEY || "secret") as { userId: string };

        const user = await prisma.user.findUnique({
            where: {
                id_user: decodedToken.userId
            },
            select: {
                id_user: true,
                identifier: true,
                first_name: true,
                last_name: true,
                univ_email: true,
                id_group: true,
                user_role: true,
                birth_date: true,
                address: true,
                phone_number:true,
                legal_guardian_phone: true,
                legal_guardian_firstname: true,
                legal_guardian_lastname: true
            }

        });

        if (!user) {
            throw new Error("User not found");
        }

        return user;
    }



}
