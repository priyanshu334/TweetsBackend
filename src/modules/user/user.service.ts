import { prisma } from "@/db/prisma";
import { UpdateProfileType } from "./user.schema";

export class UserService {
  static async getPublicProfile(username: string) {
    const user = await prisma.user.findUnique({
      where: { username },
      select: {
        id: true,
        username: true,
        name: true,
        bio: true,
        avatarUrl: true,
        isVerified: true,
        createdAt: true
      }
    });

    if (!user) {
      const error = new Error("User not found");
      (error as any).statusCode = 404;
      throw error;
    }

    return user;
  }

  static async updateProfile(userId: string, data: UpdateProfileType) {
    const user = await prisma.user.update({
      where: { id: userId },
      data,
      select: {
        id: true,
        username: true,
        name: true,
        bio: true,
        avatarUrl: true,
        updatedAt: true
      }
    });

    return user;
  }
}
