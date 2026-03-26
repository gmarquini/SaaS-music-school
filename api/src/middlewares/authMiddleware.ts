import { Request, Response, NextFunction } from 'express'

function authMiddleware(req: Request, res: Response, next: NextFunction) {
  // pegar token do header
  const authHeader = req.headers.authorization
  console.log(authHeader)

  // validar JWT
  // extrair userId
  // colocar em req.user

  return next()
}
