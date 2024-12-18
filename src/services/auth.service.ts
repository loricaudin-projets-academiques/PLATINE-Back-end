import prisma from "@/libs/prisma";
import { EncryptionService } from "@/utils/encryption/encryption.service";
import { checkIsPasswordValid, checkIsUsernameValid } from "@/utils/check"
import { DatabaseKeyProvider } from "@/utils/encryption/dbKey.service";
export class AuthentificationService{
    
    constructor(private encryptionService : EncryptionService){}

    async initConnection(username:string,pwd:string): Promise<Boolean>{
        username = username.trim()
        pwd = pwd.trim()
        if(!checkIsUsernameValid(username)){
            return false;
        }
        if(!checkIsPasswordValid(pwd)){
            return false;
        }
        try{
            const user = await prisma.user.findUnique({
                where : {
                    identifier: username
                }
            });

            if (!user) return false;

            // const mdp = await this.encryptionService.decrypt(
            //     {     
                    
            //         value: user.password,
            //         keyId: user.password_key_id, //TODO a revoir
            //         version : user.password_key_version//TODO a revoir
            //     }
            // )

            // if(mdp != pwd){
            //     return false;
            // }

            return true;
        }
        catch{
            return false;
        }
    }
    

    disconnect(){}
}

export default new AuthentificationService(new EncryptionService(new DatabaseKeyProvider));