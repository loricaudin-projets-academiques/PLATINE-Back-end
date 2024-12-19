import { ModificationTicketService } from '@/api/services/edt/modificationTicket.service';
import { RequestService } from '@/api/services/edt/request.service';
import { EnumService } from '@/api/services/enum.service';
import { Prisma, status } from '@prisma/client';
import { Request, Response } from 'express';

export class RequestController {
    constructor(
        private requestService: RequestService,
        private modificationTicketService: ModificationTicketService,
        private enumService: EnumService
    ) { }

    Create = async (req: Request, res: Response): Promise<void> => {
        try {
            const newRequest = req.body as Prisma.RequestUncheckedCreateInput;
            const result = await this.requestService.Create(newRequest)
            if (result) {
                res.status(200).json({ message: "Request created successfully" });
            } else {
                res.status(400).json({ error: 'EDT-R-C-001', message: "Error during creating request" });
            }
        }
        catch (error) {
            res.status(500).json({ error: 'EDT-R-C-002', message: "Internal server error" });
        }
    }
    GetByUser = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = req.query.userid as string;
            const result = await this.requestService.GetByUser(id)
            if (result) {
                res.status(200).json(result);
            } else {
                res.status(400).json({ error: 'EDT-R-C-001', message: "Error during getting request" });
            }
        }
        catch (error) {
            res.status(500).json({ error: 'EDT-R-D-002', message: "Internal server error" });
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
                res.status(400).json({ error: 'EDT-R-US-001', message: "Status not valid" });
                return;
            }
            const result = await this.requestService.UpdateStatus(id, status as status);

            if (result) {
                if (this.enumService.IsValidated(status)) {
                    let modifTicket: Prisma.Ticket_modificationUncheckedCreateInput;
                    await this.requestService.GetForCreateTicket(id).then((res) => {
                        modifTicket = {
                            type: "",
                            old_lesson_id: res.old_lesson_id,
                            new_lesson_id: res.new_lesson_id,
                            user_id: res.sender_id,
                            created_by_user_id: res.sender_id,
                            updated_by_user_id: res.sender_id
                        }

                    })
                    const modifTicketCreate = this.modificationTicketService.Create(modifTicket!)
                    if (modifTicketCreate) {
                        res.status(200).json({ message: "Status updated and modificationTicket created successfully" });
                    }
                    else{
                        res.status(400).json({ error: 'EDT-R-US-002', message: "Error during creating ticket" });

                    }

                }
                else{
                    res.status(200).json({ message: "Status updated successfully" });
                }

                
            } else {
                res.status(400).json({ error: 'EDT-R-US-003', message: "Error during updating ticket status" });
            }

        }
        catch (error) {
            res.status(500).json({ error: 'EDT-R-US-004', message: "Internal server error" });

        }
    }
}