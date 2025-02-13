export interface evaludationCreateSchema {
  moduleId: string
  evaluation_date: Date
  newEvaluationName : string
  created_by_user_id : string
  grade_deadline: Date
  [key: string]: any
}