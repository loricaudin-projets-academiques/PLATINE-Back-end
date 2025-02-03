import { ModificationTicketService } from "@/api/services/edt/modificationTicket.service";
import { ScheduleService } from "@/api/services/edt/schedule.service";
import { EnumService } from "@/api/services/enum.service";
import { LessonTypeCal } from "@/types/edt/lesson.types";
import { error } from "console";
import e, { Request, Response } from 'express';
import ICAL from "ical.js";

export class ScheduleController {
    constructor(
        private scheduleService: ScheduleService,
        private modificationTicketService: ModificationTicketService,
        private enumService: EnumService
    ) { }

    Export = async (req: Request, res: Response): Promise<void> => {
        try {
            const { resourceCodes } = req.body;
            const result = await this.scheduleService.Export(resourceCodes)

            if (result) {
                res.status(200).json({ message: "Schedule(s) fetched !", schedule: result });
            } else {
                res.status(400).json({ error: 'EDT-S-E-001', message: "Error during exporting of schedule(s)" });
            }
        } catch (error) {
            res.status(500).json({ error: 'EDT-S-E-002', message: "Internal server error" });
        }
    }
    GetByDate = async (req: Request, res: Response): Promise<void> => {
        try {
            const resourceCodes = req.query.ressourcecode as string;
            const startDate = req.query.startdate as string;
            const endDate = req.query.enddate as string;

            const result = await this.scheduleService.GetByDate(resourceCodes, startDate, endDate);

            if (result) {

                const tab = this.stringToLessonTypeCal(result);
                if (tab) {
                    res.status(200).json(tab)
                }
                else {
                    res.status(400).json({ error: 'EDT-S-GBD-003', message: "Error during getting schedule" });
                }

            } else {
                res.status(400).json({ error: 'EDT-S-GBD-001', message: "Error during getting schedule" });
            }
        } catch (error) {
            res.status(500).json({ error: 'EDT-S-GBD-002', message: "Internal server error" });
        }
    }


    formateDate(date: string) {
        let new_date = ""
        let str_hour = ""
        const tabdate = date.split('T')
        let tabhour = tabdate[1].split(':')
        let temp_hour = Number(tabhour[0]) + 1

        if (temp_hour < 10) {
            str_hour = "0" + temp_hour.toString()
        }

        else {
            str_hour = temp_hour.toString()
        }

        const hour = str_hour + ":" + tabhour[1]
        new_date = tabdate[0] + " " + hour
        return new_date
    }

    stringToLessonTypeCal(value: string): LessonTypeCal[] | null {
        let res: LessonTypeCal[] | null = null

        if (value != null && value != "") {
            try {
                const jcalresult = ICAL.parse(value)
                const component = new ICAL.Component(jcalresult);
                res = component.getAllSubcomponents("vevent").map((vevent, ind) => {
                    const event = new ICAL.Event(vevent);
                    // const uid = event.uid
                    let start_date = this.formateDate(event.startDate.toString())
                    let end_date = this.formateDate(event.endDate.toString())
                    let description = event.description.split("(")[0]
                    const lines = description.split("\n").filter(Boolean);
                    const group = lines[0];
                    const teacher = lines[1];


                    return {
                        id: ind,
                        title: event.summary,
                        start: start_date,
                        end: end_date,
                        location: event.location,
                        group: group,
                        teacher: teacher,
                        // uid: uid,
                        people: [description]
                    } as LessonTypeCal;
                })


            }
            catch (e) {
                res = null
            }
        }
        return res
    }

    // compareWithModification(tab: LessonTypeCal[], startDate:string, endDate: string, resourceCode: number){
    //     const tickets = await this.modificationTicketService.GetValidate(startDate, endDate, resourceCode)

    //     for(const ticket of tickets){

    //         //si date , group, prof, salle
    //         for(const lesson of tab){
    //             if(
    //                 new Date(lesson.end) === ticket.old_lesson.end_date &&
    //                 new Date(lesson.start) === ticket.old_lesson.start_date &&
                    
    //             )
    //         }
    //     }
    // }

}