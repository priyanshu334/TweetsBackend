import { prisma } from "@/db/prisma";
import { CreateTweetInput } from "./tweet.schema";

export class TweetService {
  static async createTweet(authorId: string, data: CreateTweetInput) {
    return prisma.tweet.create({
      data: {
        content: data.content,
        authorId
      }
    });
  }

  static async deleteTweet(authorId: string, tweetId: string) {
    const tweet = await prisma.tweet.findUnique({
      where: { id: tweetId }
    });

    if (!tweet || tweet.authorId !== authorId) {
      const error = new Error("Not authorized to delete this tweet");
      (error as any).statusCode = 403;
      throw error;
    }

    await prisma.tweet.delete({ where: { id: tweetId } });
  }

  static async likeTweet(userId: string, tweetId: string) {
    return prisma.like.create({
      data: { userId, tweetId }
    });
  }

  static async unlikeTweet(userId: string, tweetId: string) {
    return prisma.like.delete({
      where: { userId_tweetId: { userId, tweetId } }
    });
  }

  static async retweet(userId: string, tweetId: string) {
    return prisma.retweet.create({
      data: { userId, tweetId }
    });
  }

  static async unretweet(userId: string, tweetId: string) {
    return prisma.retweet.delete({
      where: { userId_tweetId: { userId, tweetId } }
    });
  }

  static async getHomeTimeline(userId: string, limit = 20, cursor?: string) {
    // Get list of followed users
    const following = await prisma.follow.findMany({
      where: { followerId: userId },
      select: { followingId: true }
    });

    const followingIds = following.map(f => f.followingId);
    followingIds.push(userId); // include self tweets

    const tweets = await prisma.tweet.findMany({
      where: { authorId: { in: followingIds } },
      orderBy: { createdAt: "desc" },
      take: limit + 1,
      ...(cursor
        ? {
            cursor: { id: cursor },
            skip: 1
          }
        : {})
    });

    const nextCursor = tweets.length > limit ? tweets[limit].id : null;
    const resultTweets = tweets.slice(0, limit);

    return { tweets: resultTweets, nextCursor };
  }
}
