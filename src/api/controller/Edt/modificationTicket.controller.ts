import { ModificationTicketService } from "@/api/services/edt/modificationTicket.service";
import { EnumService } from "@/api/services/enum.service";
import { ModificationTicketService } from "@/api/services/edt/modificationTicket.service";
import { EnumService } from "@/api/services/enum.service";
import { Prisma, status } from "@prisma/client";
import { Request, Response } from 'express';

export class ModificationTicketController {
    constructor(
        private modificationTicketService: ModificationTicketService,
        private enumService: EnumService
    ) {}
    ) {}

    Create = async (req: Request, res: Response): Promise<void> => {
        try {
            const newModificationTicket = req.body as Prisma.Ticket_modificationUncheckedCreateInput;
            const result = await this.modificationTicketService.Create(newModificationTicket);
            if (result) {
                res.status(200).json({ message: "Ticket created successfully" });
            } else {
                res.status(400).json({ error: 'EDT-MT-C-001', message: "Error during creating ticket" });
            }
        } catch (error) {
            res.status(500).json({ error: 'EDT-MT-C-002', message: "Internal server error" });
        }
    }

    Update = async (req: Request, res: Response): Promise<void> => {
        try {
            const newModificationTicket = req.body as Prisma.Ticket_modificationUncheckedCreateInput;
            const result = await this.modificationTicketService.Update(newModificationTicket);
            
            if (result) {
                res.status(200).json({ message: "Ticket updated successfully" });
            } else {
                res.status(400).json({ error: 'EDT-MT-U-001', message: "Error during updating ticket" });
            }
        } catch (error) {
            res.status(500).json({ error: 'EDT-MT-U-002', message: "Internal server error" });
        }
    }

    UpdateStatus = async (req: Request, res: Response): Promise<void> => {
        try {
            interface StatusUpdateRequest {
                status: string;
                id: string;
            }

            const { status, id }: StatusUpdateRequest = req.body;

            if (!this.enumService.isValidstatus(status)) {
                res.status(400).json({ error: 'EDT-MT-US-001', message: "Status not valid" });
                return;
            }

            const result = await this.modificationTicketService.UpdateStatus(status as status, id);
            
            if (result) {
                res.status(200).json({ message: "Status updated successfully" });
            } else {
                res.status(400).json({ error: 'EDT-MT-US-002', message: "Error during updating ticket status" });
            }
        } catch (error) {
            res.status(500).json({ error: 'EDT-MT-US-003', message: "Internal server error" });
        } catch (error) {
            res.status(500).json({ error: 'EDT-MT-US-003', message: "Internal server error" });
        }
    }

    GetAll = async (req: Request, res: Response): Promise<void> => {
        try {
            const tickets = await this.modificationTicketService.GetAll();
            
            if (tickets && tickets.length > 0) {
                res.status(200).json(tickets);
            } else {
                res.status(404).json({ message: 'No tickets found' });
            }
        } catch (error) {
            console.error('Error in GetAll:', error);
            res.status(500).json({ error: 'EDT-MT-GA-001', message: "Error during getting all tickets" });
        }
    }
    // GetByFiltre = async (req: Request, res: Response): Promise<void> => {
    //     try{
    //         interface StatusUpdateRequest {
    //             status: string | undefined;
    //             type: string;
        
    //         }

    //         const { status }: StatusUpdateRequest = req.body;
    //     }
    //     catch(error){
    //         console.log(error)
    //         res.status(500).json({ error: 'EDT-MT-GF-001', message: "Internal server error" });
    //     }
    // }
}