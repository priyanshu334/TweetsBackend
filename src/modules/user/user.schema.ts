import z from "zod";

export const UpdateProfileSchema = z.object({
  name:z.string().min(3).max(50).optional(),
  bio:z.string().max(100).optional(),
  avatarUrl:z.string().url().optional()

})

export type UpdateProfileType = z.infer<typeof UpdateProfileSchema>