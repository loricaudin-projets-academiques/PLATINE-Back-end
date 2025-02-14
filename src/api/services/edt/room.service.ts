import { Prisma } from "@prisma/client";
import prisma from "@/libs/prisma";
import { error } from "console";

export class RoomService {

    async GetByName(name: string) {
        try {
            const room = await prisma.room.findFirst({
                select:{
                    id_room: true
                },
                where:{
                    name: name
                }
            })
            if (room) {
                return room;
            }
            return null
        }
        catch (error) {
            console.log(error);
            throw error
        }
    }


}