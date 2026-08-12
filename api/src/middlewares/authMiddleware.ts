import { AppError } from "@/utils/AppError";
import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";
import { appendFile } from "node:fs";

interface TokenPayload {
  sub: string;
}

function authMiddleware(req: Request, res: Response, next: NextFunction) {
  // pegar token do header
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new AppError("JWT token not generated");
  }

  if (!process.env.JWT_SECRET) {
    throw new AppError("JWT secret not defined");
  }

  const secret = process.env.JWT_SECRET;

  // divide o Bearer do token e recupera apenas o token.
  const [type, token] = authHeader.split(" ");

  if (type !== "Bearer" || !token) {
    throw new AppError("Invalid authorization token");
  }

  try {
    // validar JWT e extrair userId
    const { sub: userId } = verify(token, secret) as TokenPayload;

    // colocar em req.user
    req.user = {
      id: String(userId),
    };
  } catch (error) {
    throw new AppError("Invalid token", 401);
  }

  return next();
}

export { authMiddleware };
