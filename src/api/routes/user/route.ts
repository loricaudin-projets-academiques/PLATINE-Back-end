import { Router } from "express";
import { RoleController } from "@/controller/user/role.controller";
import { UserController } from "@/controller/user/user.controller";
import { AuthController } from "@/api/controller/auth/auth.controller";

export const createUserRouter = (userController: UserController, roleController: RoleController, authController: AuthController) => {
    const router = Router();

    router.get("/list", userController.listUsers);
    router.get("/:id", userController.getUser);

    router.post("/add", authController.register);

    router.post("/createrole", roleController.CreateRole);
    router.post("/deleterole", roleController.DeleteRole);
    return router;
}
