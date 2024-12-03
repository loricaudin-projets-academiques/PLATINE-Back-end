import { Prisma, PrismaClient, status, Ticket_modification } from "@prisma/client";
import { Request, Response } from 'express';

const prisma = new PrismaClient();

const create = async (req: Request, res: Response) => {
    try{
        interface MyRequestBody {
            type: string,
            old_lesson_id: string,
            new_lesson_id: string,
            user_id: string,
            status: status
        }
    
        const {
            type,
            old_lesson_id,
            new_lesson_id,
            user_id
        } = req.body as MyRequestBody

        
    }
    catch(error){

    }
    
}
const get = async (req: Request, res: Response) => {
    res.status(200).json("test");
    
}
const getAll = async (req: Request, res: Response) => {
    res.status(200).json("test");
    
}

export {create, get, getAll}