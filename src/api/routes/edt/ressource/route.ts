import { RessourceController } from "@/api/controller/Edt/ressource.controller";
import { Router } from "express";

export const createRessourceRouteur = (controller: RessourceController) => {
    const routeur = Router();

    routeur.get("/group", controller.GetGroupRessource)
    routeur.get("/user", controller.GetUserRessource)

    return routeur
}