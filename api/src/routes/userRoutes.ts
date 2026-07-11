import { Router } from "express";

import { UserController } from "@/controllers/userController";
import { authMiddleware } from "@/middlewares/authMiddleware";

const userRoutes = Router();
const userController = new UserController();

userRoutes.post("/", userController.create);
userRoutes.get("/", authMiddleware, userController.index);
//userRoutes.patch('/:id', authMiddleware, userController.update)

export { userRoutes };
