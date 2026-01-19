import { prisma } from "@/db/prisma";
import { LoginInput, RegisterInput } from "./auth.schema";
import argon2 from "argon2";

export class AuthService{
    static async Register(data:RegisterInput){
        const existingUser = await prisma.user.findFirst({
            where:{
                OR:[{email:data.email},{username:data.username}]
            }
        })
        if(existingUser){
            throw new Error("user already exists")
        }
        const passwordHash = await argon2.hash(data.password)
        const user = await prisma.user.create({
            data:{
                email:data.email,
                username:data.username,
                password:passwordHash
            },
            select:{
                id:true,
                email:true,
                username:true,
                createdAt:true
            }
        })
    }
    static  async Login(data:LoginInput,meta:any){
        const user = await prisma.user.findFirst({
            where:{email:data.email}
        })

        if(!user||!(await argon2.verify(user.password,data.password))){
            throw new Error("Invalid credintials")
        }


  const accessToken = signAccessToken({ sub: user.id });
  const refreshToken = signRefreshToken({ sub: user.id });

  await prisma.session.create({
    data: {
      userId: user.id,
      refreshToken,
      userAgent: meta.userAgent,
      ipAddress: meta.ip
    }
  });
  return {accessToken,refreshToken}

}

}