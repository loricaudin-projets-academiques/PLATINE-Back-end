import { UserService } from "@/api/services/user/user.services";
import { Prisma, User } from "@prisma/client";
import { Request, Response } from 'express';

export class UserController {
    constructor(
        private userService: UserService
    ) {
    }

    listUsers = async (req: Request, res: Response): Promise<void> => {
        const users: User[] = await this.userService.GetListUsers(req.query);
        
        res.status(200).json(users);
        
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
