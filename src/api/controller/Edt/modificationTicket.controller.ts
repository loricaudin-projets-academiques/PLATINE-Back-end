import modificationTicketService, { ModificationTicketService } from "@/services/edt/modificationTicket.service";
import enumService, { EnumService } from "@/services/enum.service";
import { Prisma, status } from "@prisma/client";
import { Request, Response } from 'express';

export class ModificationTicketController {
        
    constructor(
        private modificationTicketService: ModificationTicketService,
        private enumService: EnumService
    ){}

    public async Create(req: Request, res: Response){
        const newModificationTicket = req.body as unknown as Prisma.Ticket_modificationUncheckedCreateInput
        if(this.modificationTicketService.Create(newModificationTicket)){
            res.status(200)
        }
        else{
            res.status(400).json({ error: 'EDT-MT-C-001', message: "Error during creating ticket" });
        }
    }

    public async Update(req: Request, res: Response){
        const newModificationTicket = req.body as unknown as Prisma.Ticket_modificationUncheckedCreateInput
        if(this.modificationTicketService.Update(newModificationTicket)){
            res.status(200)
        }
        else{
            res.status(400).json({ error: 'EDT-MT-C-001', message: "Error during Updating ticket" });
        }
    }

    public async UpdateStatus(req: Request, res: Response){
       
        interface MyRequestBody {
            status: string,
            id: string
        }
    
        const {
            status,
            id
            
        }: MyRequestBody = req.body

        if(this.enumService.isValidstatus(status)){
            if(this.modificationTicketService.UpdateStatus(status as status, id)){
                res.status(200)
            }
            else{
                res.status(400).json({ error: 'EDT-MT-US-001', message: "Error during Updating ticket" });
            }
        }
        else{
            res.status(400).json({ error: 'EDT-MT-US-001', message: "Status not valid" });
        }
        
    }
}

export default new ModificationTicketController(modificationTicketService, enumService);