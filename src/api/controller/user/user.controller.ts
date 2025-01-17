import { UserService } from "@/api/services/user/user.services";
import { Prisma, User } from "@prisma/client";
import { Request, Response } from 'express';

export class UserController {
    constructor(
        private userService: UserService
    ) {
    }

    listUsers = async (req: Request, res: Response): Promise<void> => {
        try{
            const role: string = req.query["role"] as string;

            if(!role || role === ''){
                const users: User[] = await this.userService.GetListUsers();
            }
            else{
                const users: User[] = await this.userService.GetListUsersByRole(role);
                res.status(200).json(users);
            }
        }
        catch(error){
            
        }
        
        
    }

    getUser = async (req: Request, res: Response): Promise<void> => {
        const idUser: string = req.params["id"];
        try {
            const user: User = await this.userService.GetUser(idUser);
            res.status(200).json(user);
        }
        catch(e) {
            res.status(404).json(e)
        }
    }
}
