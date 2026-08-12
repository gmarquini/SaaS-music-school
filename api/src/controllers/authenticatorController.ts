import { Request, Response } from "express";
import { UserRepository } from "@/repositories/user-repository";
import { AppError } from "@/utils/AppError";

export class Authenticator {
  constructor(private userRepository: UserRepository) {}

  authenticate = async (req: Request, res: Response) => {
    const user = await this.userRepository.findById(req.user.id);

    if (!user) {
      throw new AppError("User not found", 404);
    }

    return res.json({
      user: user.toJSON(),
    });
  };
}
