import { Request, Response } from 'express'
import { z } from 'zod'
import { prisma } from '@/database/prisma'
import { SchoolRole } from '@prisma/client'

class SchoolController {
  async create(req: Request, res: Response) {
    const bodySchema = z.object({
      name: z
        .string()
        .min(3, { message: 'o nome precisa conter ao menos 3 caracteres' }),
      rooms: z.array(z.string()).optional(),
    })

    const school = await prisma.$transaction(async (tx) => {
      // Cria a escola
      const { name, rooms } = bodySchema.parse(req.body)

      const school = await tx.school.create({
        data: {
          name,
          rooms,
        },
      })

      // Adiciona Membership
      const { id: userId } = req.user

      await tx.membership.create({
        data: {
          userId,
          schoolId: school.id,
          role: SchoolRole.manager,
        },
      })

      return school
    })

    return res.status(201).json({ school })
  }
}

export { SchoolController }
