import { Router } from "express";
import { TweetController } from "./tweet.controller";
import { authMiddleware } from "@/middlewares/auth.middleware";

const router = Router();

router.post("/", authMiddleware, TweetController.createTweet);
router.delete("/:id", authMiddleware, TweetController.deleteTweet);

router.post("/:id/like", authMiddleware, TweetController.likeTweet);
router.delete("/:id/like", authMiddleware, TweetController.unlikeTweet);

router.post("/:id/retweet", authMiddleware, TweetController.retweet);
router.delete("/:id/retweet", authMiddleware, TweetController.unretweet);
router.get("/timeline", authMiddleware, TweetController.getHomeTimeline);


export default router;
