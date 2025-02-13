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
            const user_id = req.user?.id_user ;
            const newAvailability = req.body as Prisma.AvailabilityUncheckedCreateInput;
            if (!this.enumService.isValidAvailabilityStatus(newAvailability.status)) {
                res.status(400).json({ error: 'EDT-A-C-001', message: "Status not valid" });
            }
            if (!this.enumService.isValidDayWeek(newAvailability.day)) {
                res.status(400).json({ error: 'EDT-A-C-002', message: "Day of the week not valid" });
            }
            if(user_id == undefined){
                res.status(400).json({ error: 'EDT-A-C-005', message: "User id not found" });
            }
            
            newAvailability.created_by_user_id = user_id!
            newAvailability.user_id = user_id!

            const result = await this.availabilityService.Create(newAvailability);

            if (result) {
                res.status(200).json({ message: "Availability created successfully" });
            }
            else {
                res.status(400).json({ error: 'EDT-A-C-003', message: "Error during creating Availability" });
            }
        }
        catch (error) {
            res.status(500).json({ error: 'EDT-A-C-004', message: "Internal server error" });
        }
    }

    CreateMany = async (req: Request, res: Response) => {
        try {
            const user_id = req.user?.id_user;
            const newAvailabilityList = req.body as Prisma.AvailabilityUncheckedCreateInput[];

            newAvailabilityList.forEach(newAvailability => {
                if (!this.enumService.isValidAvailabilityStatus(newAvailability.status)) {
                    res.status(400).json({ error: 'EDT-A-CM-001', message: "Status not valid" });
                }
                if (!this.enumService.isValidDayWeek(newAvailability.day)) {
                    res.status(400).json({ error: 'EDT-A-CM-002', message: "Day of the week not valid" });
                }
                if(user_id == undefined){
                    res.status(400).json({ error: 'EDT-A-C-005', message: "User id not found" });
                }
                
                newAvailability.created_by_user_id = user_id!
                newAvailability.user_id = user_id!
            });

            const result = await this.availabilityService.CreateMany(newAvailabilityList);

            if (result) {
                res.status(200).json({ message: "Availability list created successfully" });
            }
            else {
                res.status(400).json({ error: 'EDT-A-CM-003', message: "Error during creating Availability" });
            }
        }
        catch (error) {
            res.status(500).json({ error: 'EDT-A-CM-004', message: "Internal server error" });
        }
    }

    GetByUserSemestre = async (req: Request, res: Response) => {
        try {
            const id = req.query.userid as string;
            const semester = req.query.semesterid as string;
            const result = await this.availabilityService.GetByUserSemestre(id, semester);


            if (result) {
                res.status(200).json(result);
            }
            else {
                res.status(400).json({ error: 'EDT-A-GUS-001', message: "Error during getting availability" });
            }

        }
        catch (error) {
            res.status(500).json({ error: 'EDT-A-GUS-002', message: "Internal server error" });
        }
    }
    GetBySemestre = async (req: Request, res: Response) => {
        try {
            const semester = req.query.semesterid as string;
            console.log(semester)
            if (!semester || semester === "") {
                res.status(400).json({ error: 'EDT-A-GS-001', message: "Semester id not valid" });
            }
            const result = await this.availabilityService.GetBySemestre(semester);

            if (result) {
                res.status(200).json(result);
            }
            else {
                res.status(400).json({ error: 'EDT-A-GS-002', message: "Error during getting availability" });
            }
        }
        catch (error) {
            res.status(500).json({ error: 'EDT-A-GS-003', message: "Internal server error" });
        }
    }
    Update = async (req: Request, res: Response) => {
        const user_id = req.user?.id_user;
        const availability = req.body as Prisma.AvailabilityUncheckedUpdateInput;

        if (!this.enumService.isValidAvailabilityStatus(availability.status as string)) {
            res.status(400).json({ error: 'EDT-A-C-001', message: "Status not valid" });
        }
        if (!this.enumService.isValidDayWeek(availability.day as string)) {
            res.status(400).json({ error: 'EDT-A-C-002', message: "Day of the week not valid" });
        }
        if(user_id == undefined){
            res.status(400).json({ error: 'EDT-A-C-005', message: "User id not found" });
        }
        
        availability.updated_by_user_id = user_id!
        availability.user_id = user_id!

        const result = await this.availabilityService.Update(availability);
        if (result) {
            res.status(200).json({ message: "Availability updated successfully" });
        } else {
            res.status(400).json({ error: 'EDT-MT-U-001', message: "Error during updating Availability" });
        }
    }
}