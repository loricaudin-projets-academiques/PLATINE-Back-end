import { ScheduleExportService } from "@/api/services/edt/scheduleExport.service";
import { EnumService } from "@/api/services/enum.service";
import { Request, Response } from 'express';

export class ScheduleWeekFetchController {
    constructor(
        private schedExportService: ScheduleWeekFetchService,
        private enumService: EnumService
    ) {}

    Create = async (req: Request, res: Response): Promise<void> => {
        try {
            const { resourceCodes, startDate, endDate } = req.body;
            const result = await this.schedExportService.Create(resourceCodes, startDate, endDate);

            if (result) {
                res.status(200).json({ message: "Schedule(s) fetched !", schedule: result });
            } else {
                res.status(400).json({ error: 'EDT-SWF-C-001', message: "Error during exporting of schedule(s)" });
            }
        } catch(error) {
            res.status(500).json({ error: 'EDT-SWF-C-002', message: "Internal server error" });
        }
    }
}