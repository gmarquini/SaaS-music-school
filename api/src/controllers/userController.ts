import { Request, Response } from "express";
import { z } from "zod";
import { CreateUserUseCase } from "@/use-cases/user-use-cases/create-user-use-case";
import { prisma } from "@/database/prisma";
import { PrismaUserRepository } from "@/repositories/Prisma/prisma-user-repository";

class UserController {
  private prismaUserRepository: PrismaUserRepository;

  constructor() {
    this.prismaUserRepository = new PrismaUserRepository();
  }

  create = async (req: Request, res: Response) => {
    const bodySchema = z.object({
      name: z
        .string()
        .trim()
        .min(2, { message: "O nome precisa ter pelo menos 2 caracteres" }),
      email: z.email({ message: "E-mail inválido" }).trim().toLowerCase(),
      password: z
        .string()
        .min(6, { message: "Senha deve conter pelo menos 6 caracteres." }),
    });

    const { name, email, password } = bodySchema.parse(req.body);

    const createUserUseCase = new CreateUserUseCase(this.prismaUserRepository);
    const user = await createUserUseCase.execute({ name, email, password });

    res.status(201).json({ user });
  };
}

export { UserController };
