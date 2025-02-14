import { Router } from "express";
import { RoleController } from "@/controller/user/role.controller";
import { UserController } from "@/controller/user/user.controller";
import { AuthController } from "@/api/controller/auth/auth.controller";

export const createUserRouter = (userController: UserController, roleController: RoleController, authController: AuthController) => {
    const router = Router();

    router.get("/list", userController.listUsers);
    router.get("/:id", userController.getUser);
    router.post("/deleteuser", userController.DeleteUser);

    router.post("/createrole", roleController.CreateRole);
    // router.post("/updaterole", roleController.UpdateRole);
    router.post("/deleterole", roleController.DeleteRole);
    router.post("/role", roleController.GetRole);
    
    return router;
}
