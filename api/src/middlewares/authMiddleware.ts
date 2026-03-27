import { AppError } from '@/utils/AppError'
import { Request, Response, NextFunction } from 'express'
import { verify } from 'jsonwebtoken'

interface TokenPayload {
  role: string
  sub: string
}

function authMiddleware(req: Request, res: Response, next: NextFunction) {
  // pegar token do header
  const authHeader = req.headers.authorization

  if (!authHeader) {
    throw new AppError('JWT token not generated')
  }

  if (!process.env.JWT_SECRET) {
    throw new AppError('JWT secret not defined')
  }

  const secret = process.env.JWT_SECRET

  // divide o Bearer do token e recupera apenas o token.
  const [, token] = authHeader.split(' ')

  try {
    // validar JWT e extrair userId
    const { sub: userId, role } = verify(token, secret) as TokenPayload

    // colocar em req.user
    req.user = {
      id: String(userId),
      role,
    }
  } catch (error) {
    throw new AppError('Invalid token', 401)
  }

  return next()
}

export { authMiddleware }
