import { Router } from "express";
import { authMiddleware } from "@/middlewares/authMiddleware";
import { Authenticator } from "@/controllers/authenticatorController";
import { PrismaUserRepository } from "@/repositories/Prisma/prisma-user-repository";

const authenticatorRoute = Router();

const userRepository = new PrismaUserRepository();
const authenticator = new Authenticator(userRepository);

authenticatorRoute.get("/", authMiddleware, authenticator.authenticate);

export { authenticatorRoute };
