
import { Request, Response } from 'express';
import { UserDeleteFormSchema } from '@/types/rgpd/user.shema';
import { UserService } from '@/services/rgpd/user.service';
import { AuthService } from '@/api/services/auth/auth.service';
import { User } from '@prisma/client';


export class RgpdController {

    constructor(private userService: UserService, private authService: AuthService) { }

    deleteUserData = async (req: Request, res: Response) => {
        try {
            const userDeleteForm = UserDeleteFormSchema.parse(req.body);

            if(!userDeleteForm.confirmDelete){
                res.status(400).json({ error: 'You must confirm the deletion' });
            }

            var user = await this.authService.fetchCurrentUser(req) as User;

            var result = await this.userService.deleteUser(user.id_user);
            if(!result){
                res.status(500).json({ error: 'Error deleting user' });
            }

            res.status(200).json({ message: 'User deleted' });

        } catch (error) {
            res.status(500).json({ error: error });
        }
    }

}
