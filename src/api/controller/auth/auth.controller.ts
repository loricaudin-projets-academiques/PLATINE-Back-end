<<<<<<< HEAD
// import { AuthService } from "@/api/services/auth/auth.service";
import { checkIsPasswordValid, checkIsUsernameValid } from "@/utils/check";
import { EncryptionService } from "@/utils/encryption/encryption.service";
import { error } from "console";
import { decrypt } from "dotenv";
import { Request, Response } from 'express';


export class AuthController {
    /*constructor(
        private authService: AuthService,
        private encryptionService: EncryptionService
    ){}

    Login = async(req: Request, res: Response): Promise<void> => {
        try{
            const username = req.body.username as string;
            const password = req.body.password as string;

            if(!checkIsUsernameValid(username)){
                res.status(400).json({message:"Invalid username "})
            }
            if(!checkIsPasswordValid(password)){
                res.status(400).json({message:"Invalid password"})
            }
            
            let userdata=this.authService.Get(username);
            
            const promise=this.encryptionService.decryptField((await userdata).password,(await userdata).password_key_id,(await userdata).password_key_version);
            promise.then(function(result){
                console.log(result);
            })
        }
        catch(error){
            console.log(error)
        }
    }*/
}
=======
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
            const result =  await this.authService.Login(identifierOrEmail, password, res);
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


}
>>>>>>> 8ebd3c98e47fc99e09830d70c55ae1b1b06d4bbe
