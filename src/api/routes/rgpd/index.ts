import { Router } from "express";
import { RgpdController } from "@/api/controller/rgpd/rgpd.controller";

export const createUserRouter = (Controller: RgpdController) => {
    const router = Router();

    router.delete("/user-data", Controller.deleteUserData);

    return router;
}
