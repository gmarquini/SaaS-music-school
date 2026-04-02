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
      studentsIds: z.array(z.string().uuid()).optional(),
    })

    console.log(req.body)
    const { name, price, instrument, teacherId, studentsIds } =
      bodySchema.parse(req.body)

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
          connect: studentsIds?.map((id) => ({ id })) || [],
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

  async show(req: Request, res: Response) {
    const bodySchema = z.object({
      id: z.string().uuid(),
    })

    const { id: courseId } = bodySchema.parse(req.params)
    const { id: userId, role } = req.user

    const course = await prisma.course.findUnique({
      where: {
        id: courseId,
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
    })

    // Se curso não existir
    if (!course) {
      throw new AppError('Course not found', 404)
    }

    // Autorização
    if (role === 'teacher' && course.teacherId !== userId) {
      throw new AppError('Unauthorized', 403)
    }

    if (role === 'student') {
      const isEnrolled = course.students.some(
        (student) => student.id === userId
      )

      if (!isEnrolled) {
        throw new AppError('Unauthorized', 403)
      }
    }
    // Manager passa direto pelas verificações.
    return res.json(course)
  }

  async update(req: Request, res: Response) {
    const paramsSchema = z.object({
      id: z.string().uuid(),
    })

    const { id: courseId } = paramsSchema.parse(req.params)

    const bodySchema = z.object({
      name: z.string().min(3).optional(),
      price: z.number().positive().optional(),
      instrument: z.enum(Instruments).optional(),
      teacherId: z.string().uuid().optional(),
      studentsIds: z.array(z.string().uuid()).optional(),
    })

    const { name, price, instrument, teacherId, studentsIds } =
      bodySchema.parse(req.body)

    const { role } = req.user

    if (role !== 'manager') {
      throw new AppError('Unauthorized', 403)
    }

    const course = await prisma.course.findUnique({
      where: {
        id: courseId,
      },
    })

    if (!course) {
      throw new AppError('Course not found', 404)
    }

    // Montar update dinâmico
    const data: any = {}

    if (name) data.name = name
    if (price) data.price = price
    if (instrument) data.instrument = instrument
    if (teacherId) data.teacherId = teacherId

    if (studentsIds) {
      data.students = {
        set: studentsIds.map((id) => ({ id })),
      }
    }

    const updatedCourse = await prisma.course.update({
      where: { id: courseId },
      data,
    })

    return res.json(updatedCourse)
  }

  async remove(req: Request, res: Response) {
    const paramsSchema = z.object({
      id: z.string().uuid(),
    })

    const { id: courseId } = paramsSchema.parse(req.params)

    const { role } = req.user

    // Apenas manager pode deletar um curso.
    if (role !== 'manager') {
      throw new AppError('Unauthorized', 403)
    }

    // Verificar se curso existe dentro do database.
    const course = await prisma.course.findUnique({
      where: {
        id: courseId,
      },
    })

    if (!course) {
      throw new AppError('Course not found', 404)
    }

    // Deletar curso
    await prisma.course.delete({
      where: { id: courseId },
    })

    return res.status(204).send()
  }

  async addStudent(req: Request, res: Response) {
    const paramsSchema = z.object({
      courseId: z.string().uuid(),
      studentId: z.string().uuid(),
    })

    const { courseId, studentId } = paramsSchema.parse(req.params)

    const { role } = req.user

    // Apenas manager pode adicionar um aluno.
    if (role !== 'manager') {
      throw new AppError('Unauthorized.', 403)
    }

    // Verificar existência do curso.
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        students: true,
      },
    })

    if (!course) {
      throw new AppError('Course not found')
    }

    // Verificar existência do aluno.
    const student = await prisma.user.findUnique({
      where: { id: studentId },
    })

    if (!student || student.role !== 'student') {
      throw new AppError('Invalid student')
    }

    // Evitar duplicidade.
    const alreadyEnrolled = course.students.some((s) => s.id === studentId)

    if (alreadyEnrolled) {
      throw new AppError('Student already enrolled')
    }

    await prisma.course.update({
      where: { id: courseId },
      data: {
        students: {
          connect: {
            id: studentId,
          },
        },
      },
    })

    res.status(201).json({
      message: `O Aluno ${student.name} foi adicionado ao curso: ${course.name}`,
    })
  }

  async removeStudent(req: Request, res: Response) {
    const paramsSchema = z.object({
      courseId: z.string().uuid(),
      studentId: z.string().uuid(),
    })

    const { courseId, studentId } = paramsSchema.parse(req.params)

    const { role } = req.user

    // Apenas manager pode remover um aluno de um curso.
    if (role !== 'manager') {
      throw new AppError('Unauthorized.', 403)
    }

    // Verificar existência do curso.
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        students: true,
      },
    })

    if (!course) {
      throw new AppError('Course not found')
    }

    // Verificar existência do aluno.
    const student = await prisma.user.findUnique({
      where: { id: studentId },
    })

    if (!student || student.role !== 'student') {
      throw new AppError('Invalid student')
    }

    const isEnrolled = course.students.some((s) => s.id === studentId)

    if (!isEnrolled) {
      throw new AppError('Student is not enrolled in this course.')
    }

    await prisma.course.update({
      where: { id: courseId },
      data: {
        students: {
          disconnect: {
            id: studentId,
          },
        },
      },
    })

    res.status(204).send()
  }
}
