import { RoleService } from "@/api/services/user/role.service";
import { User } from "@prisma/client";
import { Request, Response  } from 'express'

export class RoleController{
    constructor(
        private roleService: RoleService,
    ){}

    CreateRole = async(req: Request, res: Response) => {
        try{
            // const name=req.body.role_name as string;
            // const userid=req.body.userid as string;
            // const access=req.body.accesslist as Array<string>;

            // const data = req.body as Prisma.RoleUncheckedCreateInput

            interface createRoleInterface {
                role_name: string;
                userid: string;
                accesslist: string[];
            }
            const { role_name, userid, accesslist}: createRoleInterface = req.body
            console.log(role_name,userid,accesslist);
            this.roleService.createRole(role_name,userid,accesslist);

            
            res.status(200).json({message:"Role creates"})
        }
        catch(error){
            console.log(error);
        }
    }
}