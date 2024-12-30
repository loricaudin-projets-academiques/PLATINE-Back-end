import prisma from "@/libs/prisma";
import { Prisma, status } from "@prisma/client";
import axios from "axios";

export class ResourceListService {
    async Create(): Promise<unknown> {  // TODO : change return type because unknown makes me wanna jump off the window
        try{
            const response = await axios.get('https://adelb.univ-lyon1.fr/portal/RestApi/portal/resourcestree?idProject=0');
            console.log("ici ==>", response.data)
            if(response.data) {
                console.log(response.data)
                return response.data;
            } else {
                return null;
            }
        }
        catch (error){
            console.log("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA")
            console.log(error);
            return false;
        }
    }
    async Update(modif: Prisma.Ticket_modificationUncheckedUpdateInput): Promise<boolean>{
        try{
            if(modif.id_ticket_modification){
                const updateTicket = await prisma.ticket_modification.update({
                    data:{
                        type: modif.type,
                        old_lesson_id: modif.old_lesson_id,
                        new_lesson_id: modif.new_lesson_id,
                        status: modif.status,
      
                        updated_by_user_id : modif.created_by_user_id,
                        updated_date: new Date()
                    },
                    where:{
                        id_ticket_modification: modif.id_ticket_modification as string
                    }
    
                })

                if(updateTicket){
                    return true
                }
                else{
                    return false
                }
            }
            else{
                return false
            }
            
        }
        catch{
            return false
        }
    }
    async UpdateStatus(status: status, id: string){
        try{
            const modifTicket = await prisma.ticket_modification.update({
                data:{
                    status: status
                },
                where: {
                    id_ticket_modification: id
                }
            })
            if(modifTicket){
                return true
            }
        }
        catch{
            return false
        }
    }
    async GetAll(){
        try{
            const tickets = await prisma.ticket_modification.findMany({
                select:{
                    id_ticket_modification: true,
                    type: true,
                    status: true,
                    user:{
                        select:{
                            id_user: true,
                            first_name: true,
                            last_name: true 
                        }
                    },
                    old_lesson:{
                        select:{
                            id_lesson: true,
                            room: true,
                            start_date: true,
                            end_date: true,
                            teacher: {
                                select:{
                                    id_user: true,
                                    first_name: true,
                                    last_name: true 
                                }
                            },
                            module:{
                                select:{
                                    id_module: true,
                                    title: true,
                                    code: true
                                }
                            },
                            class:{
                                select:{
                                    id_class: true,

                                    groups: {
                                        select:{
                                            group_name: true
                                        }
                                    },
                                    semester:{
                                        select:{
                                            semester_number: true
                                        }
                                    },
                                    class_name: true
                                }
                            }
                        }
                    },
                    new_lesson:{
                        select:{
                            id_lesson: true,
                            start_date: true,
                            end_date: true,
                            room: true,
                            teacher: {
                                select:{
                                    id_user: true,
                                    first_name: true,
                                    last_name: true 
                                }
                            },
                            module:{
                                select:{
                                    id_module: true, 
                                    title: true,
                                    code: true
                                }
                            },
                            class:{
                                select:{
                                    id_class: true,
                                    groups: {
                                        select:{
                                            group_name: true
                                        }
                                    },
                                    semester:{
                                        select:{
                                            semester_number: true
                                        }
                                    },
                                    class_name: true
                                }
                            }
                        }
                    }
                }
            })
            return tickets
        }
        catch (error){
            console.log(error)
            throw error;
        }
    }

    // async GetByFiltre(){
         
    // }

    
}