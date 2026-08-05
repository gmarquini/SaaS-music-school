import { PrismaSchoolRepository } from "./../repositories/Prisma/prisma-school-repository";
import { Request, Response } from "express";
import { z } from "zod";
import { CreateSchoolUseCase } from "@/use-cases/schoole-use-cases/create-school-use-case";

class SchoolController {
  private prismaSchoolRepository: PrismaSchoolRepository;

  constructor() {
    this.prismaSchoolRepository = new PrismaSchoolRepository();
  }

  create = async (req: Request, res: Response) => {
    const bodySchema = z.object({
      name: z
        .string()
        .min(3, { message: "o nome precisa conter ao menos 3 caracteres" }),
      rooms: z.array(z.string()).optional(),
    });

    const { name, rooms } = bodySchema.parse(req.body);

    const createSchoolUseCase = new CreateSchoolUseCase(
      this.prismaSchoolRepository,
    );

    const school = await createSchoolUseCase.execute({
      name,
      rooms: rooms ?? [],
      userId: req.user.id,
    });

    return res.status(201).json({ school });
  };
}

export { SchoolController };
