import { AvailabilityService } from '@/api/services/edt/availability.service';
import { EnumService } from '@/api/services/enum.service';
import { Prisma } from '@prisma/client';
import { Request, Response } from 'express';

export class AvailabilityController {

    constructor(
        private availabilityService: AvailabilityService,
        private enumService: EnumService
    ) { }

    Create = async (req: Request, res: Response) => {
        try {
            const newAvailability = req.body as Prisma.AvailabilityCreateInput;
            if(!this.enumService.isValidAvailibilityStatus(newAvailability.status)){
                res.status(400).json({ error: 'EDT-A-C-001', message: "Status not valid" });
            }
            if(!this.enumService.isValidDayWeek(newAvailability.day)){
                res.status(400).json({ error: 'EDT-A-C-002', message: "Day of the week not valid" });
            }

            const result = await this.availabilityService.Create(newAvailability);

            if(result){
                res.status(200).json({ message: "Availability created successfully" });
            }
            else{
                res.status(400).json({ error: 'EDT-MT-U-001', message: "Error during creating Availability" });
            }
        }
        catch (error) {
            res.status(500).json({ error: 'EDT-A-C-002', message: "Internal server error" });
        }
    }
}