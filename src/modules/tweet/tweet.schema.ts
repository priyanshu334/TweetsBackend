import z from "zod";

export const TweetSchema = z.object({
    content:z.string().min(1).max(270)
})

export type CreateTweetInput = z.infer<typeof TweetSchema>