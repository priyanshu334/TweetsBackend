import { NextFunction,Request,Response } from "express"

interface JWTPayload{
    sub:string
}

export const AuthMiddleware= (req:Request,res:Response,next:NextFunction)=>{
      const authHeader = req.headers.authorization

}