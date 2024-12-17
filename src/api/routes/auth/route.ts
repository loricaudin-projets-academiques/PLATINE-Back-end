import express from "express";
import { AuthController } from "@/controller/auth/auth.controller";
import { createAuthRouter } from "@/routes/auth/auth/route";

const router= express.Router();

const authController = new AuthController();

router.use("/", createAuthRouter(authController));
