import { Request, Response } from 'express'
import z from 'zod'
import { prisma } from '@/database/prisma'
import { AppError } from '@/utils/AppError'
import { compare } from 'bcrypt'
import { sign } from 'jsonwebtoken'

class SessionController {
  async create(req: Request, res: Response) {
    const bodySchema = z.object({
      email: z.string().email(),
      password: z.string().min(6),
    })

    const { email, password } = bodySchema.parse(req.body)

    const user = await prisma.user.findUnique({ where: { email } })

    if (!user) {
      throw new AppError('Invalid email or password')
    }

    const matchedPassword = await compare(password, user.password)

    if (!matchedPassword) {
      throw new AppError('Invalid email or password')
    }

    if (!process.env.JWT_SECRET) {
      throw new AppError('Authentication error')
    }

    const secret = process.env.JWT_SECRET

    const token = sign({ role: user.role ?? 'student' }, secret, {
      subject: user.id,
      expiresIn: '1d',
    })

    const { password: hashedPassword, ...userWithoutPassword } = user

    return res.json({ token, user: userWithoutPassword })
  }
}

export { SessionController }
