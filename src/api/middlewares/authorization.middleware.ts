import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { NextFunction, Response } from "express";

dotenv.config();

export const authorizationMiddleware = (req: any, res: any, next: any) => {
    let authHeader;
    let token;

    if (req.headers['authorization'] === undefined) {
        authHeader = req.headers['cookie'];
        token = authHeader.split('=')[1];
    } else {
        authHeader = req.headers['authorization'];
        token = authHeader && authHeader.split(' ')[1];
    }

    if (!token) {
        return res.status(401).json({ error: "No token provided, access denied" });
    }

    jwt.verify(token, process.env.PLATINE_API_KEY || "secret", (err: any, user: any) => {
        if (err) {
            return res.status(403).json({ error: "Invalid or expired token" });
        }

        if(user.userId){
            user.id_user = user.userId
        }
        if(user.user_id){
            user.id_user = user.user_id
        }
        req.user = user;
        next();
    });
};



