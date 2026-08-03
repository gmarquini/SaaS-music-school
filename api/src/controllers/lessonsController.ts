import { AppError } from "@/utils/AppError";
import { SchoolRole } from "@prisma/client";
import { Request, Response } from "express";
import { prisma } from "@/database/prisma";
import z from "zod";

export class LessonsController {
  async create(req: Request, res: Response) {
    // name, price, instrument
    const bodySchema = z.object({
      name: z.string().min(3, { message: "Insert a valid name" }),
      price: z.number().positive(),
      teacherId: z.string().uuid(),
      schoolId: z.string().uuid(),
      studentsIds: z.array(z.string().uuid()).optional(),
    });

    const { name, price, instrument, teacherId, studentsIds } =
      bodySchema.parse(req.body);

    // Apenas manager pode criar um curso.
    if (req.user.role !== UserRole.manager) {
      throw new AppError("Unauthorized", 403);
    }

    // Validar Teacher
    const teacher = await prisma.user.findUnique({
      where: { id: teacherId },
    });

    if (!teacher || teacher.role !== UserRole.teacher) {
      throw new AppError("Invalid teacher");
    }

    // Criar curso
    const lesson = await prisma.lesson.create({
      data: {
        name,
        price,
        instrument,
        managerId: req.user.id,
        teacherId,
        students: {
          connect: studentsIds?.map((id) => ({ id })) || [],
        },
      },
    });

    return res.status(201).json(lesson);
  }

  async index(req: Request, res: Response) {
    const { role, id } = req.user;
    let where = {};

    // Só cursos que ele ensina
    if (role === "teacher") {
      where = {
        teacherId: id,
      };
    }

    // Mostrar cursos onde existem um student com esse ID.
    if (role === "student") {
      where = {
        students: {
          some: {
            id: id,
          },
        },
      };
    }

    // Sem filtro, retorna tudo.
    const lessons = await prisma.lesson.findMany({
      where,
      select: {
        id: true,
        name: true,
        price: true,
        instrument: true,
        teacher: {
          select: {
            id: true,
            name: true,
          },
        },
        students: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return res.json(lessons);
  }

  async show(req: Request, res: Response) {
    const bodySchema = z.object({
      id: z.string().uuid(),
    });

    const { id: lessonId } = bodySchema.parse(req.params);
    const { id: userId, role } = req.user;

    const lesson = await prisma.lesson.findUnique({
      where: {
        id: lessonId,
      },
      include: {
        teacher: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        students: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    // Se curso não existir
    if (!lesson) {
      throw new AppError("Lesson not found", 404);
    }

    // Autorização
    if (role === "teacher" && lesson.teacherId !== userId) {
      throw new AppError("Unauthorized", 403);
    }

    if (role === "student") {
      const isEnrolled = lesson.students.some(
        (student) => student.id === userId,
      );

      if (!isEnrolled) {
        throw new AppError("Unauthorized", 403);
      }
    }
    // Manager passa direto pelas verificações.
    return res.json(lesson);
  }

  async update(req: Request, res: Response) {
    const paramsSchema = z.object({
      id: z.string().uuid(),
    });

    const { id: lessonId } = paramsSchema.parse(req.params);

    const bodySchema = z.object({
      name: z.string().min(3).optional(),
      price: z.number().positive().optional(),
      instrument: z.enum(Instruments).optional(),
      teacherId: z.string().uuid().optional(),
      studentsIds: z.array(z.string().uuid()).optional(),
    });

    const { name, price, instrument, teacherId, studentsIds } =
      bodySchema.parse(req.body);

    const { role } = req.user;

    if (role !== "manager") {
      throw new AppError("Unauthorized", 403);
    }

    const lesson = await prisma.lesson.findUnique({
      where: {
        id: lessonId,
      },
    });

    if (!lesson) {
      throw new AppError("Lesson not found", 404);
    }

    // Montar update dinâmico
    const data: any = {};

    if (name) data.name = name;
    if (price) data.price = price;
    if (instrument) data.instrument = instrument;
    if (teacherId) data.teacherId = teacherId;

    if (studentsIds) {
      data.students = {
        set: studentsIds.map((id) => ({ id })),
      };
    }

    const updatedLesson = await prisma.lesson.update({
      where: { id: lessonId },
      data,
    });

    return res.json(updatedLesson);
  }

  async remove(req: Request, res: Response) {
    const paramsSchema = z.object({
      id: z.string().uuid(),
    });

    const { id: lessonId } = paramsSchema.parse(req.params);

    const { role } = req.user;

    // Apenas manager pode deletar um curso.
    if (role !== "manager") {
      throw new AppError("Unauthorized", 403);
    }

    // Verificar se curso existe dentro do database.
    const lesson = await prisma.lesson.findUnique({
      where: {
        id: lessonId,
      },
    });

    if (!lesson) {
      throw new AppError("Lesson not found", 404);
    }

    // Deletar curso
    await prisma.lesson.delete({
      where: { id: lessonId },
    });

    return res.status(204).send();
  }

  async addStudent(req: Request, res: Response) {
    const paramsSchema = z.object({
      lessonId: z.string().uuid(),
      studentId: z.string().uuid(),
    });

    const { lessonId, studentId } = paramsSchema.parse(req.params);

    const { role } = req.user;

    // Apenas manager pode adicionar um aluno.
    if (role !== "manager") {
      throw new AppError("Unauthorized.", 403);
    }

    // Verificar existência do curso.
    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      include: {
        students: true,
      },
    });

    if (!lesson) {
      throw new AppError("Lesson not found");
    }

    // Verificar existência do aluno.
    const student = await prisma.user.findUnique({
      where: { id: studentId },
    });

    if (!student || student.role !== "student") {
      throw new AppError("Invalid student");
    }

    // Evitar duplicidade.
    const alreadyEnrolled = lesson.students.some((s) => s.id === studentId);

    if (alreadyEnrolled) {
      throw new AppError("Student already enrolled");
    }

    await prisma.lesson.update({
      where: { id: lessonId },
      data: {
        students: {
          connect: {
            id: studentId,
          },
        },
      },
    });

    res.status(201).json({
      message: `O Aluno ${student.name} foi adicionado ao curso: ${lesson.name}`,
    });
  }

  async removeStudent(req: Request, res: Response) {
    const paramsSchema = z.object({
      lessonId: z.string().uuid(),
      studentId: z.string().uuid(),
    });

    const { lessonId, studentId } = paramsSchema.parse(req.params);

    const { role } = req.user;

    // Apenas manager pode remover um aluno de um curso.
    if (role !== "manager") {
      throw new AppError("Unauthorized.", 403);
    }

    // Verificar existência do curso.
    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      include: {
        students: true,
      },
    });

    if (!lesson) {
      throw new AppError("Lesson not found");
    }

    // Verificar existência do aluno.
    const student = await prisma.user.findUnique({
      where: { id: studentId },
    });

    if (!student || student.role !== "student") {
      throw new AppError("Invalid student");
    }

    const isEnrolled = lesson.students.some((s) => s.id === studentId);

    if (!isEnrolled) {
      throw new AppError("Student is not enrolled in this lesson.");
    }

    await prisma.lesson.update({
      where: { id: lessonId },
      data: {
        students: {
          disconnect: {
            id: studentId,
          },
        },
      },
    });

    res.status(204).send();
  }
}
