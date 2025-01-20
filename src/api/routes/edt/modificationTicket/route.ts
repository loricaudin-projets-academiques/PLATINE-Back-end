import { ModificationTicketController } from '@/api/controller/Edt/modificationTicket.controller';
import express, { Router } from 'express';

export const createModificationTicketRouter = (controller: ModificationTicketController ) => {
    const router = Router();
    
    router.post("/", controller.Create)
    router.put("/", controller.Update)
    router.post("/status", controller.UpdateStatus)
    router.get("/all", controller.GetAll)

    return router
}
