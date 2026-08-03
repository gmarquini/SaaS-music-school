import { Request, Response } from "express";
import { z } from "zod";
import { CreateUserUseCase } from "@/use-cases/user-use-cases/create-user-use-case";
import { prisma } from "@/database/prisma";
import { PrismaUserRepository } from "@/repositories/Prisma/prisma-repository";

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

  index = async (req: Request, res: Response) => {
    const querySchema = z.object({
      membership: z
        .union([
          z.enum(["student", "teacher", "manager"]),
          z.array(z.enum(["student", "teacher", "manager"])),
        ])
        .optional(),
      page: z.coerce.number().int().min(1).default(1),
    });

    const { membership, page } = querySchema.parse(req.query);

    let where = {};

    if (Array.isArray(membership)) {
      where = {
        role: {
          in: membership,
        },
      };
    } else if (membership) {
      where = {
        membership,
      };
    }

    const perPage = 20;

    const users = await prisma.user.findMany({
      take: perPage,
      skip: (page - 1) * perPage,
      orderBy: {
        createdAt: "desc",
      },
      where,
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    res.json(users);
  };
}

export { UserController };
