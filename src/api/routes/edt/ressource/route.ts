import { RessourceController } from "@/api/controller/Edt/ressource.controller";
import { Router } from "express";

export const createRessourceRouter = (controller: RessourceController) => {
    const router = Router();

    router.get("/group", controller.GetGroupRessource)
    router.get("/user", controller.GetUserRessource)
    router.get("/teacher", controller.GetTeacherRessource)
    router.get("/allRessources", controller.GetAllResource)
    return router
}