import { Request, Response } from "express";
import { TweetService } from "./tweet.service";
import { createTweetSchema } from "./tweet.schema";
import { asyncHandler } from "@/utils/asyncHandler";

export class TweetController {
  static createTweet = asyncHandler(async (req: Request, res: Response) => {
    const authorId = (req as any).user.id;
    const data = createTweetSchema.parse(req.body);

    const tweet = await TweetService.createTweet(authorId, data);
    res.status(201).json({ success: true, data: tweet });
  });

  static deleteTweet = asyncHandler(async (req: Request, res: Response) => {
    const authorId = (req as any).user.id;
    const { id } = req.params;

    await TweetService.deleteTweet(authorId, id);
    res.status(204).send();
  });

  static likeTweet = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const { id } = req.params;

    await TweetService.likeTweet(userId, id);
    res.status(204).send();
  });

  static unlikeTweet = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const { id } = req.params;

    await TweetService.unlikeTweet(userId, id);
    res.status(204).send();
  });

  static retweet = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const { id } = req.params;

    await TweetService.retweet(userId, id);
    res.status(204).send();
  });

  static unretweet = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const { id } = req.params;

    await TweetService.unretweet(userId, id);
    res.status(204).send();
  });
  static getHomeTimeline = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const { cursor, limit } = req.query;

  const timeline = await TweetService.getHomeTimeline(
    userId,
    Number(limit) || 20,
    cursor as string | undefined
  );

  res.json({
    success: true,
    data: timeline.tweets,
    nextCursor: timeline.nextCursor
  });
});

}
