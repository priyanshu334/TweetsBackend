import { logger } from "@/utils/logger";
import { NextFunction,Request,Response } from "express";

export const ErrorMiddleware = (err:any, req:Request,res:Response,next:NextFunction)=>{

    logger.error(err)
    const StatusCode = err.StatusCode|| 500;
    res.status(StatusCode).json({
        success:false,
        message:err.message || "internal server error"
    })
}