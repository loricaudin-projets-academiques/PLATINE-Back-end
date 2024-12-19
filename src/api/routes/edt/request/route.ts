import { RequestController } from "@/api/controller/Edt/request.controller";
import { Router } from "express";

export const createRequestRouteur = (controller: RequestController) => {
    const routeur = Router();

    routeur.post("/", controller.Create)
    routeur.get("/", controller.GetByUser)
    routeur.put("/status", controller.UpdateStatus)

    return routeur
}