import { AvailabilityController } from "@/api/controller/Edt/availability.controller";
import { Router } from "express";

export const createAvailabilityRouteur = (controller: AvailabilityController) => {
    const routeur = Router();

    routeur.post("/", controller.Create)

    return routeur
}