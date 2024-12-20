import { Router } from "express";
import { UserController } from "@/controller/user/user.controller";

export const createUserRouter = (Controller: UserController) => {
    const router = Router();

    router.get("/list", Controller.listUsers);
    router.get("/:id", Controller.getUser);

    return router;
}
