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