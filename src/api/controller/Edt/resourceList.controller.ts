import { ResourceListService } from "@/api/services/edt/resourceList.service";
import { EnumService } from "@/api/services/enum.service";
import { Request, Response } from 'express';

export class ResourceListController {
    constructor(
        private resourceListService: ResourceListService,
        private enumService: EnumService
    ) {}

    Create = async (req: Request, res: Response): Promise<void> => {
        try {
            console.log("EXPORT EXPORT EXPORT")
            const newExport = req.body;
            console.log("EXPORT je teste des trucs au secours ", newExport)
            const result = await this.resourceListService.Create()

            if (result) {
                res.status(200).json({ message: "Resource list fetched !" });
                res.send(result)
            } else {
                res.status(400).json({ error: 'EDT-SE-C-001', message: "Error during fetching of resource list" });
            }

        } catch(error) {
            res.status(500).json({ error: 'EDT-SE-C-002', message: "Internal server error" });
        }
    }
}