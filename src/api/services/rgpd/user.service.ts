import prisma from "@/libs/prisma";
import { checkStringNotEmpty } from "@/utils/check";
import logger from "@/utils/logger";


export class UserService {
    
    deleteUser = async (id: string): Promise<boolean> => {
        if (!checkStringNotEmpty(id)) {
            throw new Error('user id is empty');
        }
    
        try {
            await prisma.user.delete({
                where: {
                    id_user: id,
                },
            });
            return true; 
        } catch (error) {
            logger.error('Error deleting user:', error);
            return false; 
        }
    };
    



}
