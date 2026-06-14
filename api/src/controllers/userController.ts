import { Request, Response } from 'express'
import { prisma } from '@/database/prisma'
import { z } from 'zod'
import { AppError } from '@/utils/AppError'
import { hash } from 'bcrypt'

class UserController {
  async create(req: Request, res: Response) {
    const bodySchema = z.object({
      name: z
        .string()
        .trim()
        .min(2, { message: 'O nome precisa ter pelo menos 2 caracteres' }),
      email: z
        .string()
        .email({ message: 'E-mail inválido' })
        .trim()
        .toLowerCase(),
      password: z
        .string()
        .min(6, { message: 'Senha deve conter pelo menos 6 caracteres.' }),
    })

    const { name, email, password } = bodySchema.parse(req.body)

    // valida e-mail único
    const UserWithSameEmail = await prisma.user.findUnique({ where: { email } })

    if (UserWithSameEmail) {
      throw new AppError('Já existe um usuário com esse email.', 409)
    }

    // criptografa a senha
    const hashedPassword = await hash(password, 8)

    // Insere os dados no banco de dados
    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    })

    res.status(201).json({ message: 'Usuário cadastrado com sucesso!' })
  }

  async index(req: Request, res: Response) {
    const querySchema = z.object({
      membership: z
        .union([
          z.enum(['student', 'teacher', 'manager']),
          z.array(z.enum(['student', 'teacher', 'manager'])),
        ])
        .optional(),
    })

    const { membership } = querySchema.parse(req.query)

    let where = {}

    if (Array.isArray(membership)) {
      where = {
        role: {
          in: membership,
        },
      }
    } else if (membership) {
      where = {
        membership,
      }
    }

    const users = await prisma.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        memberships: true,
      },
    })

    res.json(users)
  }
}

export { UserController }
