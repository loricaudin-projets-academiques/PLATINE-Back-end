
import { UserController } from "@/api/controller/user/user.controler";
import { Router } from "express";

export const createUserRouter = (userController: UserController) => {
    const router = Router();

    //router.get("/login", authController.Login)
    return router
}