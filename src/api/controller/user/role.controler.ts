import { RoleService } from "@/api/services/user/role.service";
import { User } from "@prisma/client";
import { Request, Response  } from 'express'

export class RoleController{
    constructor(
        private roleService: RoleService,
    ){}

    CreateRole = async(req: Request, res: Response) => {
        try{
            interface createRoleInterface {
                role_name: string;
                userid: string;
                accesslist: string[];
            }
            const { role_name, userid, accesslist}: createRoleInterface = req.body

            const result = this.roleService.createRole(role_name,userid,accesslist);
            
            if(result){
                res.status(200).json({message:"Role creates"})
            }
            else{
                res.status(400).json({ error: 'USR-CR-001', message: "Error during creating role" });
            }
        }
        catch(error){
            console.log(error);
            res.status(500).json({ error: 'USR-CR-002', message: "Internal server error" });
        }
    }
}