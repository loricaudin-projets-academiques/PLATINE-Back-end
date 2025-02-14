import { GroupService } from "@/api/services/edt/group.service";
import { LessonService } from "@/api/services/edt/lesson.service";
import { ModuleService } from "@/api/services/edt/module.service";
import { RoomService } from "@/api/services/edt/room.service";
import { SemesterService } from "@/api/services/edt/semester.service";
import { EnumService } from "@/api/services/enum.service";
import { UserService } from "@/api/services/user/user.service";
import { LessonEdtUnivType, LessonTypeCal } from "@/types/edt/lesson.types";
import { LessonType, Prisma } from "@prisma/client";
import { Request, Response } from 'express';
import { title } from "process";


export class LessonController {
    constructor(
        private lessonService: LessonService,
        private userService: UserService,
        private groupService: GroupService,
        private moduleService: ModuleService,
        private enumService: EnumService,
        private roomService: RoomService
    ) { }

    GestFromEDT = async (req: Request, res: Response) => {
        try {
<<<<<<< HEAD
            // const user_id = req.user?.id_user;
            const user_id ='add193f7-c37f-47b6-8bdf-b76f48a41143'
            const newLesson = req.body as LessonTypeCal;
            const info = this.extractInfo(newLesson.title)
            const { firstValue, lastValue } = this.splitText(newLesson.group);
            const semester_number = this.semesterByGroup(newLesson.start, firstValue)
            const { firstValue: last_name, lastValue: first_name } = this.splitText(newLesson.teacher);
            console.log(first_name)
            console.log(last_name)

            const lesson = await this.lessonService.GetByAdeId(newLesson.uid) as Prisma.LessonUncheckedCreateInput
            if (lesson) {
=======
            const newLesson = req.body as LessonEdtUnivType;
            const info = this.extractInfo(newLesson.title)
            const { firstValue, lastValue } = this.splitText(newLesson.group_name);
            const semester_number = this.semesterByGroup(newLesson.start, firstValue)
            const { firstValue: first_name, lastValue: last_name } = this.splitText(newLesson.teacher_name);

            const lesson = await this.lessonService.GetByAdeId(newLesson.uid) as Prisma.LessonUncheckedCreateInput
            if(lesson){
>>>>>>> dev/ress
                const nles = await this.lessonService.updateCom(lesson.id_lesson!, newLesson.comment)
                res.status(200).json(nles);
                return
            }

            if (!this.enumService.isValidLessonType(info?.type as string)) {
                res.status(400).json({ error: 'EDT-L-G-001', message: "Lesson type not found" });
                return
            }

<<<<<<< HEAD
            // const group = await this.groupService.getByResourceCode(newLesson.);
            // if(!group){
            //     res.status(400).json({ error: 'EDT-L-G-002', message: "group not found" });
            //     return
            // }

            //teacher
            const teacher = await this.userService.GetUserByName(first_name, last_name)
            let teacher_uid: string | null = null
            if(teacher){
                teacher_uid = teacher.id_user;
            }

            //room
            const room = (await this.roomService.GetByName(newLesson.location))
            let room_uid: string | null = null
            if(room){
                room_uid = room.id_room;
            }

            //module
            const module = await this.moduleService.GetByParam(info?.code!)
            if (!module) {
                res.status(400).json({ error: 'EDT-L-G-005', message: "module not found" });
                return
            }

            const lessonParam: Prisma.LessonUncheckedCreateInput = {
                room_id: room_uid,
                start_date: new Date(newLesson.start),
                end_date: new Date(newLesson.end),
                teacher_id: teacher_uid,
                created_by_user_id: user_id,
                type: info?.type as LessonType,
                ade_id: newLesson.uid,
                module_id: module?.id_module!,
                comment: newLesson.comment
            }
            const nlesson = await this.lessonService.Create(lessonParam)

            if (!nlesson) {
                res.status(400).json({ error: 'EDT-L-G-006', message: "Error during creating lesson" });
                return
            }
            res.status(200).json(nlesson)

=======
            const group = await this.groupService.getByResourceCode(newLesson.resource_code);
            if(!group){
                res.status(400).json({ error: 'EDT-L-G-002', message: "group not found" });
                return
            }

            //teacher
            const teacher = await this.userService.GetUserByName(first_name, last_name)
            if (!teacher) {
                res.status(400).json({ error: 'EDT-L-G-003', message: "Teacher not found" });
                return
            }

            //room
            const room = (await this.roomService.GetByName(newLesson.location)).id_room as string | null
            if(!room){
                res.status(400).json({ error: 'EDT-L-G-003', message: "Room not found" })
            }


            //lesson
            // const lesson = await this.lessonService.GetByParams(new Date(newLesson.start), new Date(newLesson.end), group.class_id, teacher!.id_user)
            // if (lesson) {
            //     res.status(200).json(lesson)
            // }
            else {
                //module
                const module = await this.moduleService.GetByParam(info?.code!)
                if (!module) {
                    res.status(400).json({ error: 'EDT-L-G-005', message: "module not found" });
                    return
                }

                const lessonParam: Prisma.LessonUncheckedCreateInput = {
                    room_id: room,
                    start_date: newLesson.start,
                    end_date: newLesson.end,
                    teacher_id: teacher.id_user,
                    created_by_user_id: newLesson.user_id,
                    type: info?.type as LessonType,
                    ade_id: newLesson.uid,
                    module_id: module?.id_module!
                }
                const lesson = await this.lessonService.Create(lessonParam)

                if (!lesson) {
                    res.status(400).json({ error: 'EDT-L-G-006', message: "Error during creating lesson" });
                    return
                }
                res.status(200).json(lesson)
            }
>>>>>>> dev/ress
        }
        catch (error) {
            console.log(error)
            res.status(500).json({ error: 'EDT-L-G-007', message: "Internal server error" });
        }
    }

<<<<<<< HEAD
    GetComment = async (req: Request, res: Response) => {
        try {
            const uid = req.query.uid as string
            if (uid && uid != '') {
                const lesson = await this.lessonService.GetByAdeId(uid) as Prisma.LessonUncheckedCreateInput
                if (lesson) {
                    res.status(200).json(lesson.comment);
                }
                else {
                    res.status(200).json(null)
                }
            }
            else {
                res.status(400).json({ error: 'EDT-L-GC-002', message: "uid null" })
            }

        }
        catch (error) {
            console.error(error)
            res.status(500).json({ error: 'EDT-L-GC-001', message: "Internal server error" });
        }
    }

=======
>>>>>>> dev/ress
    private splitText(text: string): { firstValue: string; lastValue: string } {
        const parts = text.trim().split(" ");
        const firstValue = parts[0];
        const lastValue = parts.slice(1).join(" ");
        return { firstValue, lastValue };
    }

    private getAcademicYear(dateString: string): number {
        const date = new Date(dateString);
        //if september
        if (date.getMonth() > 9) {
            return date.getFullYear();
        }
        else {
            return date.getFullYear() - 1;
        }
    }
    private extractInfo(title: string) {
        const regex = /^(R[\w.]+(?:\s\d+)?)\s(.+?)\s(TD|TP|CM)\s(\w+)(?:\s(\d+h))?$/;
        const match = title.match(regex);

        if (match) {
            return {
                code: match[1].trim(),
                description: match[2].trim(),
                type: match[3],
                group: match[4],
                duration: match[5] || "N/A"
            };
        } else {
            return null; // Si le format ne correspond pas
        }
    }
    private semesterByGroup(dateString: string, groupName: string) {
        const date = new Date(dateString);
        let semester: number = 1
        switch (groupName) {
            case "BUT1":
                semester = 1;
                break
            case "BUT2":
                semester = 3;
                break
            case "BUT3":
                semester = 5;
                break
        }

        if (date.getMonth() <= 9) {
            semester += 1
        }
        return semester

    }


}