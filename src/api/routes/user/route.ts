import { RoleController } from "@/api/controller/user/role.controler";
import { Router } from "express";
import { UserController } from "@/controller/user/user.controller";

export const createUserRouter = (Controller: UserController) => {
    const router = Router();

    router.get("/list", Controller.listUsers);
    router.get("/:id", Controller.getUser);

    router.post("/createrole", userController.CreateRole);
    router.post("/deleterole", userController.DeleteRole);
    return router
}
