import prisma from "@/libs/prisma";
import { checkStringNotEmpty } from "@/utils/check";
import logger from "@/utils/logger";


export class UserDataService {
    
    async deleteUser(id: string): Promise<boolean>{
        if (!checkStringNotEmpty(id)) {
            throw new Error('user id is empty');
        }
    
        try {
            await prisma.user.update({
                where: { id_user: id },
                data: {
                    address: "",
                    first_name: "",
                    last_name: "",
                    phone_number: "",
                    univ_email: "",
                    birth_date: "",
                }
            });
            return true; 
        } catch (error) {
            logger.error('Error when remove user data:', error);
            return false; 
        }
    };
    



}
