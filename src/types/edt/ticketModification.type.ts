export interface TicketModification {
    old_lesson: LessonTicket;
    new_lesson: LessonTicket ;
    type: 'Deleted' | 'Update' | 'Create' | 'Move' | 'Reverse';
};


export interface LessonTicket  {
    id_lesson: string;
    room: string;
    ade_id: string | null;
    start_date: Date;
    end_date: Date;
    first_name: string,
    last_name: string,
    id_teacher: string,
    resourceCode: number,
    group_name: string,
}