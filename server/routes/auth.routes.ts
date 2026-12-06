import { Router } from "express";
import { loginUser, logoutUser, registerUser } from "../controllers/auth.controller.ts";
import { validateCredentials } from "../middleware/validateCredentials.ts";

export const authRouter = Router();

authRouter.post("/register", validateCredentials, registerUser);
authRouter.post("/login", validateCredentials, loginUser);
authRouter.post("/logout", logoutUser);
