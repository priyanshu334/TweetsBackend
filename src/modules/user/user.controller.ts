import { Request, Response } from "express";
import { UserService } from "./user.service";
import { updateProfileSchema } from "./user.schema";

export class UserController {
  static async getProfile(req: Request, res: Response) {
    const { username } = req.params;

    const profile = await UserService.getPublicProfile(username);

    res.json({
      success: true,
      data: profile
    });
  }

  static async updateProfile(req: Request, res: Response) {
    const userId = (req as any).user.id;
    const data = updateProfileSchema.parse(req.body);

    const updated = await UserService.updateProfile(userId, data);

    res.json({
      success: true,
      data: updated
    });
  }
}
