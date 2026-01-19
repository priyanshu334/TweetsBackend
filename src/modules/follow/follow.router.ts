import { AuthMiddleware } from "@/middlewares/auth.middleware";
import { asyncHandler } from "@/utils/asynchandler";
import { Router } from "express";
import { FollowController } from "./follow.controller";

const FollowRouter = Router();

FollowRouter.post("/:userId",AuthMiddleware,asyncHandler(FollowController.follow))
FollowRouter.delete("/:userId",AuthMiddleware,asyncHandler(FollowController.unfollow))