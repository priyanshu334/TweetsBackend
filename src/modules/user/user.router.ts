import { asyncHandler } from "@/utils/asynchandler";
import { Router } from "express";
import { UserController } from "./user.controller";
import { AuthMiddleware } from "@/middlewares/auth.middleware";

const UserRouter = Router();

UserRouter.get("/:username",asyncHandler(UserController.getProfile))
UserRouter.patch("/:me",AuthMiddleware,asyncHandler(UserController.updateProfile))

export default UserRouter