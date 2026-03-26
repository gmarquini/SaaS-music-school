import { Request, Response, NextFunction } from 'express'
import { prisma } from '@/database/prisma'
import { UserRole } from '@prisma/client'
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
      role: z
        .enum([UserRole.student, UserRole.professor, UserRole.manager])
        .default(UserRole.student),
    })

    const { name, email, password, role } = bodySchema.parse(req.body)

    // valida e-mail único
    const UserWithSameEmail = await prisma.user.findUnique({ where: { email } })

    if (UserWithSameEmail) {
      throw new AppError('Já existe um usuário com esse email.')
    }

    // criptografa a senha
    const hashedPassword = await hash(password, 8)

    // Insere os dados no banco de dados
    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
      },
    })

    res.status(201).json({ message: 'Usuário cadastrado com sucesso!' })
  }
}

export { UserController }
