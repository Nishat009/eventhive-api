import { Router } from "express";
import { loginSchema, signupSchema } from "./auth.validation";
import { authController } from "./auth.controller";

export const authRoutes = Router();
authRoutes.post("/signup",validateRequest({body:signupSchema}), authController.signup);
authRoutes.post("/login",validateRequest(loginSchema), authController.login);