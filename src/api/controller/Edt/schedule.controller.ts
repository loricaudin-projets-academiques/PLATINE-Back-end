import { LessonService } from "@/api/services/edt/lesson.service";
import { ModificationTicketService } from "@/api/services/edt/modificationTicket.service";
import { RessourceService } from "@/api/services/edt/ressource.service";
import { ScheduleService } from "@/api/services/edt/schedule.service";
import { EnumService } from "@/api/services/enum.service";
import { lesson, LessonTypeCal } from "@/types/edt/lesson.types";
import { LessonType, Prisma } from "@prisma/client";
import { Request, Response } from "express";
import ICAL from "ical.js";

export class ScheduleController {
    constructor(
        private scheduleService: ScheduleService,
        private modificationTicketService: ModificationTicketService,
        private enumService: EnumService,
        private lessonService: LessonService,
        private resourceService: RessourceService
    ) {}

    Export = async (req: Request, res: Response): Promise<void> => {
        try {
            const { resourceCodes } = req.body;
            const result = await this.scheduleService.Export(resourceCodes);

            if (result) {
                res.status(200).json({ message: "Schedule(s) fetched !", schedule: result });
            } else {
                res.status(400).json({ error: "EDT-S-E-001", message: "Error during exporting of schedule(s)" });
            }
        } catch (error) {
            res.status(500).json({ error: "EDT-S-E-002", message: "Internal server error" });
        }
    };
    GetByDate = async (req: Request, res: Response): Promise<void> => {
        try {
            const resourceCodes = req.body.resources as string;
            const startDate = req.body.startDate as string;
            const endDate = req.body.endDate as string;
            const listresource = req.body.listNameResources as string[];

            const result = await this.scheduleService.GetByDate(resourceCodes, startDate, endDate);

            if (result) {
                let tab = this.stringToLessonTypeCal(result, listresource);
                if (tab) {
                    res.status(200).json(tab);
                } else {
                    res.status(400).json({ error: "EDT-S-GBD-003", message: "Error during getting schedule" });
                }
            } else {
                res.status(400).json({ error: "EDT-S-GBD-001", message: "Error during getting schedule" });
            }
        } catch (error) {
            res.status(500).json({ error: "EDT-S-GBD-002", message: "Internal server error" });
        }
    };

    GetByUser = async (req: Request, res: Response): Promise<void> => {
        try{
            const user_id = req.user?.id_user;
            const startDate = req.query.startDate as string;
            const endDate = req.query.endDate as string;
            this.resourceService.GetResourceByUser(user_id).then((result) =>{
                if(result){
                    this.scheduleService.GetByDate(result.toString(), startDate, endDate).then((data) =>{
                        let tab = this.stringToLessonTypeCal(data, []);
                        if (tab) {
                            res.status(200).json(tab);
                        } else {
                            res.status(400).json({ error: "EDT-S-GBD-003", message: "Error during getting schedule" });
                        }
                    })
                }
                else{
                    res.status(400).json({ error: "EDT-S-GBU-001", message: "Error during getting schedule by user" });

                }
            })
        }
        catch(error) {
            res.status(500).json({ error: "EDT-S-GBU-002", message: "Internal server error" })
        }
    }

    formateDate(date: string) {
        let new_date = "";
        let str_hour = "";
        const tabdate = date.split("T");
        let tabhour = tabdate[1].split(":");
        let temp_hour = Number(tabhour[0]) + 1;

        if (temp_hour < 10) {
            str_hour = "0" + temp_hour.toString();
        } else {
            str_hour = temp_hour.toString();
        }

        const hour = str_hour + ":" + tabhour[1];
        new_date = tabdate[0] + " " + hour;
        return new_date;
    }

    stringToLessonTypeCal(value: string, listresource: string[]): LessonTypeCal[] | null {
        let res: LessonTypeCal[] | null = null;
        if (value != null && value != "") {
            try {
                const jcalresult = ICAL.parse(value);
                const component = new ICAL.Component(jcalresult);
                res = component.getAllSubcomponents("vevent").map((vevent, ind) => {
                    const event = new ICAL.Event(vevent);
                    const uid = event.uid;
                    let start_date = this.formateDate(event.startDate.toString());
                    let end_date = this.formateDate(event.endDate.toString());
                    let description = event.description.split("(")[0];
                    let location = event.location.toUpperCase();
                    let numCol = 0;
                    listresource.forEach((e, ind) => {
                        const last_caractere = e.slice(-1, e.length);
                        if (last_caractere == "A" || last_caractere == "B") {
                            e = e.slice(0, -1);
                        }
                        if (e.includes("ASPE")) {
                            e = "Année Spéciale";
                            if (description.includes(e)) {
                                numCol = ind % 12; // 12 est le nombre de couleur dispo dans le calendrier
                            }
                        } else {
                            if (description.includes(e.toUpperCase())) {
                                numCol = ind % 12; // 12 est le nombre de couleur dispo dans le calendrier
                            }
                            if (location.includes(e.toUpperCase())) {
                                numCol = ind % 12;
                            }
                        }
                    });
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
                        uid: uid,
                        people: [description],
                        calendarId: "col" + numCol.toString(),
                    } as LessonTypeCal;
                });
            } catch (e) {
                res = null;
            }
        }
        return res;
    }

    // async compareWhithLesson(tab: LessonTypeCal[], startdate: string, enddate: string) {
    //     const list: lesson[] = (await this.lessonService.GetLessonByDate(
    //         new Date(startdate),
    //         new Date(enddate)
    //     )) as lesson[];

    //     list.forEach((lesson) => {
    //         tab.forEach((item) => {
    //             if (item.uid === lesson.ade_id) {
    //                 item.comment = lesson.comment;
    //             }
    //         });
    //     });
    //     return tab;
    // }

    // async compareWithModification(tab: LessonTypeCal[], startdate: string, enddate: string, resourceCode: number) {
    //     const startDate = new Date(startdate);
    //     const endDate = new Date(enddate);
    //     const tickets = await this.modificationTicketService.GetValidate(startDate, endDate, resourceCode);
    //     const res: LessonTypeCal[] = tab
    //     tickets.forEach(ticket => {
    //         const lessonsToCompare = [ticket.old_lesson, ticket.new_lesson];

    //         lessonsToCompare.forEach(lesson => {
    //             if (!lesson) return;

    //             tab.forEach(event => {
    //                 const sameSchedule = new Date(event.start) === lesson.start_date && new Date(event.end) === lesson.end_date;
    //                 const sameGroup = lesson.Lesson_group?.some(lg => lg.group.group_name === event.group);
    //                 const sameTeacher = lesson.teacher && `${lesson.teacher.first_name} ${lesson.teacher.last_name}` === event.teacher;
    //                 const sameUid = event.uid === lesson.ade_id && lesson.ade_id != null;

    //                 if (sameSchedule && ((sameGroup && sameTeacher ) || sameUid)) {
    //                     switch(ticket.type){
    //                         case 'Deleted':
    //                             tab.splice(tab.indexOf(event),1)
    //                             break;
    //                         case 'Update':
    //                             break;
    //                         case 'Create':
    //                             break;
    //                         case 'Change':
    //                             break;

    //                     }
    //                 }

    //             });
    //         });
    //     });
    // }

    // private process(tab: LessonTypeCal[], tickets: any[]): LessonTypeCal[] {
    //     let result: LessonTypeCal[] = [...tab];

    //     for (const ticket of tickets) {
    //         switch (ticket.type) {
    //             case 'Deleted':
    //                 if (ticket.old_lesson) {
    //                     result = result.filter(item => !this.compared(item, ticket.old_lesson!));
    //                 }
    //                 break;

    //             case 'Update':
    //                 if (ticket.old_lesson && ticket.new_lesson) {
    //                     result = result.map(item => this.compared(item, ticket.old_lesson!) ? { ...item, /* Mettez à jour les propriétés ici */ } : item);
    //                 }
    //                 break;

    //             case 'Create':
    //                 if (ticket.new_lesson) {
    //                     // Ajoutez la nouvelle lesson à la liste result
    //                     result.push({ /* Créez un nouveau LessonTypeCal à partir de ticket.new_lesson */ });
    //                 }
    //                 break;

    //             case 'Move':
    //                 if (ticket.old_lesson && ticket.new_lesson) {
    //                     const oldIndex = result.findIndex(item => this.compared(item, ticket.old_lesson!));
    //                     const newIndex = result.findIndex(item => this.compared(item, ticket.new_lesson!));

    //                     if (oldIndex !== -1 && newIndex !== -1) {
    //                         // Supprimez l'ancienne lesson et ajoutez la nouvelle
    //                         result.splice(oldIndex, 1);
    //                         result.splice(newIndex, 0, { /* Créez un nouveau LessonTypeCal à partir de ticket.new_lesson */ });
    //                     } else if (oldIndex !== -1) {
    //                         // Supprimez l'ancienne lesson
    //                         result.splice(oldIndex, 1);
    //                     } else if (newIndex !== -1) {
    //                         // Ajoutez la nouvelle lesson
    //                         result.splice(newIndex, 0, { /* Créez un nouveau LessonTypeCal à partir de ticket.new_lesson */ });
    //                     }
    //                 }
    //                 break;

    //             case 'Reverse':
    //                 if (ticket.old_lesson && ticket.new_lesson) {
    //                     const oldIndex = result.findIndex(item => this.compared(item, ticket.old_lesson!));
    //                     const newIndex = result.findIndex(item => this.compared(item, ticket.new_lesson!));

    //                     if (oldIndex !== -1 && newIndex !== -1) {
    //                         // Inversez les deux lessons
    //                         [result[oldIndex], result[newIndex]] = [result[newIndex], result[oldIndex]];
    //                     } else if (oldIndex !== -1) {
    //                         // Ajoutez la nouvelle lesson
    //                         result.push({ /* Créez un nouveau LessonTypeCal à partir de ticket.new_lesson */ });
    //                     } else if (newIndex !== -1) {
    //                         // Ajoutez l'ancienne lesson
    //                         result.push({ /* Créez un nouveau LessonTypeCal à partir de ticket.old_lesson */ });
    //                     }
    //                 }
    //                 break;

    //             default:
    //                 break;
    //         }
    //     }

    //     return result;
    // }

    // private compared(lessonADE :LessonTypeCal, lesson: any): boolean{
    //     const sameSchedule = new Date(lessonADE.start) === lesson.start_date && new Date(lessonADE.end) === lesson.end_date;
    //     const sameGroup = lesson.Lesson_group?.some((lg:any) => lg.group.group_name === lessonADE.group);
    //     const sameTeacher = lesson.teacher && `${lesson.teacher.first_name} ${lesson.teacher.last_name}` === lessonADE.teacher;
    //     const sameUid = lessonADE.uid === lesson.ade_id && lesson.ade_id != null;
    //     return (sameSchedule && ((sameGroup && sameTeacher ) || sameUid));
    // }

    // private CreateLessonFromticket(ticket : any): LessonTypeCal{
    //     const lesson: LessonTypeCal = new LessonTypeCal
    // }
}
