import { AlternanceController } from "@/api/controller/stage-alternance/alternance.controller";
import { Router } from "express";

export const createStagAlternanceRouter = (alternanceController: AlternanceController) => {
    const router = Router();
    
    router.get("/", alternanceController.getAll)
    router.post("alternance/offer/add",alternanceController.createOffer)
    return router
}

