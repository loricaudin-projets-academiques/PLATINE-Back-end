
import { Request, Response } from 'express';
import { UserDeleteFormSchema } from '@/types/rgpd/user.shema';
import { UserDataService } from '@/api/services/rgpd/userdata.service';
import { AuthService } from '@/api/services/auth/auth.service';
import { User } from '@prisma/client';


export class RgpdController {

    constructor(private userService: UserDataService, private authService: AuthService) { }

    deleteUserData = async (req: Request, res: Response) => {
        try {
            const userDeleteForm = UserDeleteFormSchema.parse(req.body);

            if(!userDeleteForm.confirmDelete){
                throw new Error('You must confirm the deletion');
            }

            var user = await this.authService.fetchCurrentUser(req) as User;

            var result = await this.userService.deleteUser(user.id_user);
            if(!result){
                throw new Error('Error while deleting user');
            }

            res.status(200).json({ message: 'User deleted' });

        } catch (error) {
            res.status(400).json({ error: (error as Error).message });
        }
    }

}
