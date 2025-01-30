import prisma from "@/libs/prisma";
import { Prisma, status } from "@prisma/client";
import { EnumService } from "../enum.service";
import { validate } from "uuid";

export class ModificationTicketService {
    async Create(create: Prisma.Ticket_modificationUncheckedCreateInput): Promise<boolean> {
        try {
            const newTicket = await prisma.ticket_modification.create({
                data: {
                    type: create.type,
                    old_lesson_id: create.old_lesson_id,
                    new_lesson_id: create.new_lesson_id,
                    user_id: create.user_id,
                    status: create.status,

                    created_by_user_id: create.created_by_user_id,
                    updated_by_user_id: create.created_by_user_id
                }
            })
            if (newTicket) {
                return true
            }
            else {
                return false
            }
        }
        catch (error) {
            console.log(error)
            return false
        }
    }
    async Update(modif: Prisma.Ticket_modificationUncheckedUpdateInput): Promise<boolean> {
        try {
            if (modif.id_ticket_modification) {
                const updateTicket = await prisma.ticket_modification.update({
                    data: {
                        type: modif.type,
                        old_lesson_id: modif.old_lesson_id,
                        new_lesson_id: modif.new_lesson_id,
                        status: modif.status,

                        updated_by_user_id: modif.updated_by_user_id,
                        updated_date: new Date()
                    },
                    where: {
                        id_ticket_modification: modif.id_ticket_modification as string
                    }

                })

                if (updateTicket) {
                    return true
                }
                else {
                    return false
                }
            }
            else {
                return false
            }

        }
        catch {
            return false
        }
    }
    async UpdateStatus(status: status, id: string) {
        try {
            const modifTicket = await prisma.ticket_modification.update({
                data: {
                    status: status
                },
                where: {
                    id_ticket_modification: id
                }
            })
            if (modifTicket) {
                return true
            }
        }
        catch {
            return false
        }
    }
    async GetAll() {
        try {
            const tickets = await prisma.ticket_modification.findMany({
                select: {
                    id_ticket_modification: true,
                    type: true,
                    status: true,
                    user: {
                        select: {
                            id_user: true,
                            first_name: true,
                            last_name: true
                        }
                    },
                    old_lesson: {
                        select: {
                            id_lesson: true,
                            room: true,
                            start_date: true,
                            end_date: true,
                            teacher: {
                                select: {
                                    id_user: true,
                                    first_name: true,
                                    last_name: true
                                }
                            },
                            module: {
                                select: {
                                    id_module: true,
                                    title: true,
                                    code: true
                                }
                            },
                            class: {
                                select: {
                                    id_class: true,

                                    groups: {
                                        select: {
                                            group_name: true
                                        }
                                    },
                                    semester: {
                                        select: {
                                            semester_number: true
                                        }
                                    },
                                    class_name: true
                                }
                            }
                        }
                    },
                    new_lesson: {
                        select: {
                            id_lesson: true,
                            start_date: true,
                            end_date: true,
                            room: true,
                            teacher: {
                                select: {
                                    id_user: true,
                                    first_name: true,
                                    last_name: true
                                }
                            },
                            module: {
                                select: {
                                    id_module: true,
                                    title: true,
                                    code: true
                                }
                            },
                            class: {
                                select: {
                                    id_class: true,
                                    groups: {
                                        select: {
                                            group_name: true
                                        }
                                    },
                                    semester: {
                                        select: {
                                            semester_number: true
                                        }
                                    },
                                    class_name: true
                                }
                            }
                        }
                    }
                },
                where: {
                    status: "pending"
                }
            })
            return tickets
        }
        catch (error) {
            console.log(error)
            throw error;
        }
    }

    async GetValidate(startdate: string, enddate: string, ressourcecode: string) {
        const startDate = new Date(startdate)
        const endDate = new Date(enddate);
        const validSatatus = "validated"
        try {
            const tickets = await prisma.ticket_modification.findMany({
                select: {

                },
                where: {
                    AND: [
                        {
                            OR: [
                                {
                                    old_lesson: {
                                        start_date: {
                                            gte: startDate,
                                            lte: endDate
                                        }
                                    }
                                },
                                {
                                    old_lesson:{
                                        end_date:{
                                            gte: startDate,
                                            lte: endDate
                                        }
                                    }
                                }
                            ],
                        },
                        {
                            status: validSatatus
                        },
                        {
                            OR:[
                                {
                                    old_lesson:{
                                        class:{
                                            groups : {
                                                
                                            }
                                        }
                                    }
                                }
                            ]
                        }
                    ]


                }
            })
        }
        catch (error) {
            console.log(error)
            throw error;
        }
    }


}