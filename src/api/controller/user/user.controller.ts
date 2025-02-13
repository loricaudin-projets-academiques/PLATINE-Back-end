import { UserService } from "@/api/services/user/user.service";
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
            const group: string = req.query["group"] as string;
            let users: User[]

            if(role && role !== '') {
                users = await this.userService.GetListUsersByRole(role);
            } else if(group && group !== '') {
                users = await this.userService.GetListStudentUsersByGroup(group);
            } else {
                users = await this.userService.GetListUsers();
            }

            res.status(200).json(users);
        }
        catch(e){
            res.status(404).json(e)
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

    DeleteUser = async(req: Request, res: Response) => {
        try{
            const user_id: string = req.body.user_id;

            const result = this.userService.delUser(user_id);

            if(await result){
                res.status(200).json({message:"User deletes"})
            }
            else{
                res.status(400).json({ error: 'USR-CR-001', message: "Error during deleting user" });
            } 
        }
        catch(error){
            console.log(error);
            res.status(500).json({ error: 'USR-CR-002', message: "Internal server error" });
        }
    }
}
