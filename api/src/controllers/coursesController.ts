import { AppError } from '@/utils/AppError'
import { Instruments, UserRole } from '@prisma/client'
import { Request, Response } from 'express'
import { prisma } from '@/database/prisma'
import z from 'zod'

export class CoursesController {
  async create(req: Request, res: Response) {
    // name, price, instrument
    const bodySchema = z.object({
      name: z.string().min(3, { message: 'Insert a valid name' }),
      price: z.number().positive(),
      instrument: z.enum(Instruments).default(Instruments.other),
      teacherId: z.string().uuid(),
      studentId: z.array(z.string().uuid()).optional(),
    })

    console.log(req.body)
    const { name, price, instrument, teacherId, studentId } = bodySchema.parse(
      req.body
    )

    // Apenas manager pode criar um curso.
    if (req.user.role !== UserRole.manager) {
      throw new AppError('Unauthorized', 403)
    }

    // Validar Teacher
    const teacher = await prisma.user.findUnique({
      where: { id: teacherId },
    })

    if (!teacher || teacher.role !== UserRole.teacher) {
      throw new AppError('Invalid teacher')
    }

    // Criar curso
    const course = await prisma.course.create({
      data: {
        name,
        price,
        instrument,
        managerId: req.user.id,
        teacherId,
        students: {
          connect: studentId?.map((id) => ({ id })) || [],
        },
      },
    })

    return res.status(201).json(course)
  }

  async index(req: Request, res: Response) {
    const { role, id } = req.user
    let where = {}

    // Só cursos que ele ensina
    if (role === 'teacher') {
      where = {
        teacherId: id,
      }
    }

    // Mostrar cursos onde existem um student com esse ID.
    if (role === 'student') {
      where = {
        students: {
          some: {
            id: id,
          },
        },
      }
    }

    // Sem filtro, retorna tudo.
    const courses = await prisma.course.findMany({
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
    })

    return res.json(courses)
  }
}
