import { LoginSchema, RegisterSchema } from "./auth.schema";
import {Request,Response}from "express"
import { AuthService } from "./auth.service";

export class AuthController{
    static async register(req:Request,res:Response){
        const data = RegisterSchema.parse(req.body)

        const user = await AuthService.Register(data);

        res.status(201).json({
            success:true,
            data:user
        })
    }

   static async login(req: Request, res: Response) {
  const data = LoginSchema.parse(req.body);

  const tokens = await AuthService.login(data, {
    userAgent: req.headers["user-agent"],
    ip: req.ip
  });

  res
    .cookie("refreshToken", tokens.refreshToken, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production"
    })
    .json({
      success: true,
      accessToken: tokens.accessToken
    });
}

}