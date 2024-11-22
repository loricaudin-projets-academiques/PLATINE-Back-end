import { Prisma } from "@prisma/client";

class ModificationTicketService {
    async create(modif: Prisma.Ticket_modificationCreateInput): Promise<boolean> {
        try{
            return true
        }
        catch{
            return false
        }
    }
}

export default new ModificationTicketService();