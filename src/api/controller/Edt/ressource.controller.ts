import { RessourceService } from "@/api/services/edt/ressource.service";
import { AllRessourcesType, GroupRessourceType, UserRessourceType, RoomType } from "@/types/edt/ressource.types";
import { Request, Response } from 'express';

export class RessourceController {
    constructor(private ressourceService: RessourceService){
    }

    GetGroupRessource = async(req: Request, res: Response) => {
        try{
            const result: GroupRessourceType[] = await this.ressourceService.GetGroupRessource();

            if(result){
                res.status(200).json(result)
            }
            else{
                res.status(400).json({ error: 'EDT-RS-GGR-001', message: "Error during getting group resource" });
            }
        }
        catch(error){
            res.status(500).json({ error: 'EDT-RS-GGR-002', message: "Internal server error" });
        }
    }

    GetUserRessource = async(req: Request, res: Response) => {
        try{
            const result: UserRessourceType[] = await this.ressourceService.GetUserRessource();

            if(result){
                res.status(200).json(result)
            }
            else{
                res.status(400).json({ error: 'EDT-RS-GUR-001', message: "Error during getting User resource" });
            }
        }
        catch(error){
            res.status(500).json({ error: 'EDT-RS-GUR-002', message: "Internal server error" });
        }
    }

    GetTeacherRessource = async(req: Request, res: Response) => {
        try{
            const result: UserRessourceType[] = await this.ressourceService.GetTeacherRessource();

            if(result){
                res.status(200).json(result)
            }
            else{
                res.status(400).json({ error: 'EDT-RS-GUR-001', message: "Error during getting Teacher resource" });
            }
        }
        catch(error){
            res.status(500).json({ error: 'EDT-RS-GUR-002', message: "Internal server error" });
        }
    }

    GetAllResource = async(req: Request, res:Response) => {
        try{
            const resultTeacher: UserRessourceType[] = await this.ressourceService.GetTeacherRessource();
            const resultGroup: GroupRessourceType[] = await this.ressourceService.GetGroupRessource();
            const room : RoomType[] = await this.ressourceService.GetRoomRessource();
            const result: AllRessourcesType = {
                teachers: resultTeacher,
                groups: resultGroup,
                rooms: room
            }
            if(resultTeacher && resultGroup){
                res.status(200).json(result)
            }
            else{
                res.status(400).json({ error: 'EDT-RS-GUR-001', message: "Error during getting all resources" });
            }
        }
        catch(error){
            res.status(500).json({ error: 'EDT-', message: "Internal server error" });
        }
    }
}