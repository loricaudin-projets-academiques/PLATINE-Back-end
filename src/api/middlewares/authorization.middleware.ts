import dotenv from "dotenv";
import { Response, Request } from "express";
import jwt from "jsonwebtoken";
import { serialize } from "cookie";
import prisma from "@/libs/prisma";
dotenv.config();


export const authorizationMiddleware = async (req: Request, res: Response, next: () => void) => {
    const accessToken = req.cookies?.accessToken;
    const refreshToken = req.cookies?.refreshToken;

    if (!accessToken && !refreshToken) {
        return res.status(401).json({ message: "No access or refresh token provided" });
    }

    try {
        if (accessToken) {
            const decodedToken = jwt.verify(accessToken, process.env.PLATINE_API_KEY || "secret") as { userId: string };
            const user = await prisma.user.findUnique({ where: { id_user: decodedToken.userId } });

            if (!user) throw new Error("Invalid access token");

            (req as any).user = user;
            return next();
        }
    } catch (error) {
        console.error("Access token verification failed:", error);
    }

    try {
        if (refreshToken) {
            const decodedToken = jwt.verify(refreshToken, process.env.PLATINE_API_KEY || "secret") as { userId: string };
            const user = await prisma.user.findUnique({ where: { id_user: decodedToken.userId } });

            if (!user) throw new Error("Invalid refresh token");

            const newAccessToken = jwt.sign(
                { userId: user.id_user, email: user.univ_email },
                process.env.PLATINE_API_KEY || "secret",
                { expiresIn: "1h" }
            );

            res.setHeader("Set-Cookie", serialize("accessToken", newAccessToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
                maxAge: 60 * 60 * 1000,
                path: "/"
            }));

            (req as any).user = user;
            return next();
        }
    } catch (error) {
        console.error("Refresh token verification failed:", error);
        return res.status(401).json({ message: "Invalid refresh token" });
    }
};








