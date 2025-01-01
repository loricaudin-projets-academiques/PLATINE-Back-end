import { ScheduleExportService } from "@/api/services/edt/scheduleExport.service";
import { EnumService } from "@/api/services/enum.service";
import { Request, Response } from 'express';

export class ScheduleExportController {
    constructor(
        private schedExportService: ScheduleExportService,
        private enumService: EnumService
    ) {}

    Create = async (req: Request, res: Response): Promise<void> => {
        try {
            console.log("EXPORT EXPORT EXPORT");
            const { resourceCodes } = req.body;
            console.log("EXPORT je teste des trucs au secours ", req.body)
            const result = await this.schedExportService.Create(resourceCodes)

            if (result) {
                res.status(200).json({ message: "Schedule(s) fetched !", schedule: result });
            } else {
                res.status(400).json({ error: 'EDT-SE-C-001', message: "Error during exporting of schedule(s)" });
            }

        } catch(error) {
            res.status(500).json({ error: 'EDT-SE-C-002', message: "Internal server error" });
        }
    }
}