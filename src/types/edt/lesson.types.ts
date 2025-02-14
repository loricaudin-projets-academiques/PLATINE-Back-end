import { strict } from "assert"
import { string } from "zod"

export interface LessonEdtUnivType{
    title: string,
    start:string,
    end: string,
    location: string,
    group_name: string,
    teacher_name: string,
    comment: string,
    user_id: string,
    uid: string,
    resource_code: number,
}

export interface LessonTypeCal{
    id: number,
    title: string,
    start: string,
    end: string,
    location: string,
    group: string,
    teacher: string,
    uid: string,
    comment: string,
    people: [string],
    calendarId: string
}

export interface lesson {
    id_lesson: string,
    ade_id: string,
    comment: string
}