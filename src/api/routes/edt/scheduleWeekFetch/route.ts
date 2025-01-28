import { ScheduleWeekFetchController } from '@/api/controller/Edt/scheduleWeekFetch.controller';
import express, { Router } from 'express';

export const createScheduleExportRouter = (controller: ScheduleWeekFetchController ) => {
    const router = Router();
    
    router.post("/", controller.Create)

    return router;
}
