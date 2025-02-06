export interface AbsenceType{
    reason: string,
    lesson_id: String
    resource_id: String
    user_id: String
    summary_id: String
    created_date: Date
    updated_date: Date
    created_by_user_id: String
    updated_by_user_id: String
    justifications: Justification[]
}

export interface Justification {
    id_justification: String
    file_name: String
    is_justified: Boolean
    student_id: String
    absence_id: String
  
    created_date: Date
    updated_date: Date
    created_by_user_id: String
    updated_by_user_id: String
}