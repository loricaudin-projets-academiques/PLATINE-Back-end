import { Request, Response } from "express";
import { AuthService } from "@/api/services/auth/auth.service";
import { Prisma } from "@prisma/client";


export class AuthController {
    constructor(
        private authService: AuthService
    ) {
    }

    register = async (req: Request, res: Response): Promise<void> => {
        let user : Prisma.UserUncheckedCreateInput = req.body as Prisma.UserUncheckedCreateInput;
        try {
            const newUser = await this.authService.Register(user);
            res.json(newUser);
        } catch (error) {
            if (error instanceof Error) {
                res.status(500).json({
                    error: error.message
                });
            }

        }
    }

    login = async (req: Request, res: Response): Promise<void> => {
        const {
            identifierOrEmail,
            password
        } = req.body;


        try {
            const result =  await this.authService.Login(identifierOrEmail, password, req, res);
            res.json(result);
        } catch (error) {
            if (error instanceof Error) {
                res.status(500).json({
                    error: error.message
                });
            }
        }
    }

    refreshTokenFromCookie = async (req: Request, res: Response): Promise<void> => {
        try {
            const { accessToken } = await this.authService.refreshTokenFromCookie(req);
            res.json({ accessToken });
        } catch (error) {
            if (error instanceof Error) {
                res.status(401).json({ error: error.message });
            }
        }
    };

    logout = async (req: Request, res: Response): Promise<void> => {
        try {
            await this.authService.Logout(req, res);
            res.json({ message: "Logout successful" });
        } catch (error) {
            if (error instanceof Error) {
                res.status(401).json({ error: error.message });
            }
        }
    }

    fetchCurrentUser = async (req: Request, res: Response): Promise<void> => {
        try {
            const user = await this.authService.fetchCurrentUser(req);
            res.json(user);
        } catch (error) {
            if (error instanceof Error) {
                res.status(401).json({ error: error.message });
            }
        }
    }




}
