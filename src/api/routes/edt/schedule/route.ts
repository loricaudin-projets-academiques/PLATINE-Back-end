import { ScheduleController } from '@/api/controller/Edt/schedule.controller';
import express, { Router } from 'express';

export const createScheduleRouter = (controller: ScheduleController ) => {
    const router = Router();
    
    router.post("/export", controller.Export)
    router.post("/",controller.GetByDate)
    router.get('/user', controller.GetByUser)

    return router;
}
