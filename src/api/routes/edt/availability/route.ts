import { AvailabilityController } from "@/api/controller/Edt/availability.controller";
import { Router } from "express";

export const createAvailabilityRouteur = (controller: AvailabilityController) => {
    const routeur = Router();

    routeur.post("/", controller.Create)
    routeur.post("/list", controller.CreateMany) 
    routeur.get("/semester", controller.GetBySemestre)
    routeur.get("/", controller.GetByUserSemestre)
    routeur.put("/", controller.Update)

    return routeur
}