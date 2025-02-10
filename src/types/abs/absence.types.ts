import { Justification, Lesson, User } from "@prisma/client"

export interface AbsenceType{
    reason: string,
    lesson_id: String
    user_id: String

    created_date: Date
    updated_date: Date

    user: User
    lesson: Lesson
    created_by_user_id: String
    updated_by_user_id?: String
    justifications: Justification[]
}

export interface AbsenceInputType{
    reason: string,
    date_start: Date,
    date_end: Date,
}
