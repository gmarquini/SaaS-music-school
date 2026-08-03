import { Request, Response } from "express";
import z from "zod";
import { prisma } from "@/database/prisma";
import { AppError } from "@/utils/AppError";
import { AuthUserUseCase } from "@/use-cases/user-use-cases/auth-user-use-case";
import { PrismaUserRepository } from "@/repositories/Prisma/prisma-repository";

class SessionController {
  async create(req: Request, res: Response) {
    const bodySchema = z.object({
      email: z.email(),
      password: z.string().min(6),
    });

    const { email, password } = bodySchema.parse(req.body);

    const prismaUserRepository = new PrismaUserRepository();
    const authUserUseCase = new AuthUserUseCase(prismaUserRepository);

    const authenticate = authUserUseCase.execute({
      email,
      password,
    });

    return res.json(authenticate);
  }
}

export { SessionController };
