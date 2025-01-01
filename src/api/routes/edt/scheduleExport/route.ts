import { ScheduleExportController } from '@/api/controller/Edt/scheduleExport.controller';
import express, { Router } from 'express';

export const createScheduleExportRouter = (controller: ScheduleExportController ) => {
    const router = Router();
    
    router.get("/", controller.Create)

    return router;
}
