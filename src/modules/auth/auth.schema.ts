import z from "zod";

export const RegisterSchema = z.object({
    email:z.string().email(),
    username:z.string().min(3).max(20),
    password:z.string().min(8)
})

export const LoginSchema = z.object({
    email:z.string(),
    password:z.string().min(8)
})

export type RegisterInput = z.infer<typeof RegisterSchema>
export type LoginInput = z.infer<typeof LoginSchema>