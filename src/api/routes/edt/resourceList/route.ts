import { ResourceListController } from '@/api/controller/Edt/resourceList.controller';
import express, { Router } from 'express';

export const createResourceListRouter = (controller: ResourceListController ) => {
    const router = Router();
    
    router.get("/", controller.Create)

    return router;
}
