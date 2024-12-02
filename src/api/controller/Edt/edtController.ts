import { PrismaClient } from "@prisma/client";
import { Request, Response } from 'express';

const prisma = new PrismaClient();


const getEdt = async (req: Request, res: Response) => {
    res.status(200).json("test");
    
}

export {getEdt}