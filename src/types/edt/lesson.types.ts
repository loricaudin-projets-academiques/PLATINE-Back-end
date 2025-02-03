export interface LessonEdtUnivType{
    title: string,
    start:string,
    end: string,
    location: string,
    group_name: string,
    teacher_name: string,
    user_id: string,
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
    people: [string]
}