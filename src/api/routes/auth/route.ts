import { Router } from "express";
import { AuthController } from "@/controller/auth/auth.controller";

export const createAuthRouter = (Controller: AuthController) => {
    const router = Router();

    // router.post("/login", Controller.login);
    router.post("/register", Controller.register);
    router.post("/login", Controller.login);

    router.post("/refresh-token", Controller.refreshTokenFromCookie);
    // router.post("/logout", Controller.logout);

    return router;
}
