import { RequestService } from '@/api/services/edt/request.service';
import { Prisma } from '@prisma/client';
import { Request, Response } from 'express';

export class RequestController{
    constructor(
        private requestService: RequestService
    ){}

    Create = async (req: Request, res: Response) : Promise<void> => {
        try{
            const newRequest = req.body as Prisma.RequestUncheckedCreateInput;
            const result = await this.requestService.Create(newRequest)
            if (result) {
                res.status(200).json({ message: "Request created successfully" });
            } else {
                res.status(400).json({ error: 'EDT-R-C-001', message: "Error during creating request" });
            }
        }
        catch (error){
            res.status(500).json({ error: 'EDT-R-C-002', message: "Internal server error"});
        }
    }
    GetByUser = async (req: Request, res: Response): Promise<void> => {
        try{
            const id = req.query.userid as string;
            const result = await this.requestService.GetByUser(id)
            if (result) {
                res.status(200).json(result);
            } else {
                res.status(400).json({ error: 'EDT-R-C-001', message: "Error during getting request" });
            }
        }
        catch (error){
            res.status(500).json({ error: 'EDT-R-D-002', message: "Internal server error"});
        }
    }
}