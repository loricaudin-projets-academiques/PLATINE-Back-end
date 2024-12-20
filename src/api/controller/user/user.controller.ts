import { UserService } from "@/api/services/user/user.services";
import { Prisma, User } from "@prisma/client";
import { Request, Response } from 'express';

export class UserController {
    constructor(
        private userService: UserService
    ) {
    }

    listUsers = async (req: Request, res: Response): Promise<void> => {
        const users: User[] = await this.userService.GetListUsers();
        
        res.status(200).json(users);
        
    }
}
