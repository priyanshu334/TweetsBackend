import { prisma } from "@/db/prisma"

export class FollowService{
    static async follow(followerId:string,followingId:string){
        if(followerId===followingId){
            throw new Error("you cannot follow yourself")
        }
        await prisma.follow.create({
            data:{
                followerId,
                followingId
            }
        })

    }
    static async unfollow(followerId:string,followingId:string){
        await prisma.follow.delete({
            where:{
                follower_followingId:{
                    followerId,
                    followingId
                }
            }
        })
        
    }
}