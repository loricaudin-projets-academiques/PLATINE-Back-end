import profRessourcesService, { ProfRessourcesService } from './../../services/ress/profRessources.service';
import { Request, Response } from "express"

export class ProfRessourcesController {
    constructor(private ProfRessourcesService: ProfRessourcesService) { }

    async getAll(req: Request, res: Response) {
        res.status(200).json({ message: "Test" })
        return;
    }

}
