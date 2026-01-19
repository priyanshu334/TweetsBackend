import { Router } from "express";
import { AuthController } from "./auth.controller";
import { asyncHandler } from "@/utils/asynchandler";

const AuthRouter = Router()

AuthRouter.post("/register",asyncHandler(AuthController.register))
AuthRouter.post("/login",asyncHandler(AuthController.login))

export default AuthRouter