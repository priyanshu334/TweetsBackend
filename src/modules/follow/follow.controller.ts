import {Request,Response} from "express"
import { FollowService } from "./follow.service"
export class FollowController{
    static async follow(req:Request,res:Response){
        const followerId = (req as any).user.id
        const {userId} = req.params

        await FollowService.follow(followerId,userId as string)
        res.status(204).send();



     }
     static async unfollow(req:Request,res:Response){
        
     }
}