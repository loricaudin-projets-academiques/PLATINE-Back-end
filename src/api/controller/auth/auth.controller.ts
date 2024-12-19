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
            const result =  await this.authService.Login(identifierOrEmail, password);
            res.json(result);
        } catch (error) {
            if (error instanceof Error) {
                res.status(500).json({
                    error: error.message
                });
            }
        }
    }


}
