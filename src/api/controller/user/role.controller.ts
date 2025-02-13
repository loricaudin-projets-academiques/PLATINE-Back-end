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

            const result = await this.roleService.createRole(role_name,userid,accesslist);
            
            if(await result){
                res.status(200).json({message:"Role creates"})
            }
            else{
                res.status(400).json({ error: 'USR-CR-001', message: "Error during creating role" });
            }
        }
        catch(error){
            console.log(error);
            res.status(500).json({ error: 'USR-CR-001', message: "Internal server error" });
        }
    }

    DeleteRole = async(req: Request, res: Response) => {
        try{
            const role_id: string = req.body.role_id;

            const result = await this.roleService.delRole(role_id);

            if(result){
                res.status(200).json({message:"Role deletes"})
            }
            else{
                res.status(400).json({ error: 'USR-CR-002', message: "Error during deleting role" });
            } 
        }
        catch(error){
            console.log(error);
            res.status(500).json({ error: 'USR-CR-002', message: "Internal server error" });
        }
    }

    GetRole = async(req: Request, res: Response) => {
        try {
            const role_id: string = req.body.idRole;
            console.log("role id : " + role_id)
            const result = await this.roleService.getRole(role_id);
            console.log("result : " + result)
            if(result) {
                res.status(200).json(result);
            } else {
                res.status(500).json({error: 'USR-CR-003', message: "Error during fetching of roles"})
            }
        }
        catch(error) {
            console.log(error);
            res.status(500).json({ error: 'USR-CR-003', message: "Internal server error" });
        }
    }
}