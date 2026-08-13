import { PrismaUserRepository } from "@/repositories/Prisma/prismaUserRepository";
import { AuthUserUseCase } from "@/useCases/userUseCases/AuthUserUseCase";
import { Request, Response } from "express";
import z from "zod";

class SessionController {
  create = async (req: Request, res: Response) => {
    const bodySchema = z.object({
      email: z.email(),
      password: z.string().min(6),
    });

    const { email, password } = bodySchema.parse(req.body);

    const prismaUserRepository = new PrismaUserRepository();
    const authUserUseCase = new AuthUserUseCase(prismaUserRepository);

    const authenticate = await authUserUseCase.execute({
      email,
      password,
    });

    return res.json(authenticate);
  };
}

export { SessionController };
