
import { RoleController } from "@/api/controller/user/role.controler";
import { Router } from "express";

export const createUserRouter = (userController: RoleController) => {
    const router = Router();

    router.post("/createrole", userController.CreateRole);
    router.post("/deleterole", userController.DeleteRole);
    return router
}