import { Router } from "express";
import { AuthController } from "@/controller/auth/auth.controller";

export const createAuthRouter = (Controller: AuthController) => {
    const router = Router();

    router.post("/register", Controller.register);
    router.post("/login", Controller.login);
    router.post("/logout", Controller.logout);


    router.get("/refresh-token", Controller.refreshTokenFromCookie);
    router.get("/current-user", Controller.fetchCurrentUser);

    return router;
}
