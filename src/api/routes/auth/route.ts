import { AuthController } from "@/api/controller/auth/auth.controller";
import { Router } from "express";

export const createAuthRouter = (authController: AuthController) => {
    const router = Router();

    //router.get("/login", authController.Login)
    return router
}