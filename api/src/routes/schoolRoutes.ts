import { Router } from "express";
import { SchoolController } from "@/controllers/schoolController";
import { authMiddleware } from "@/middlewares/authMiddleware";

const schoolRoutes = Router();
const schoolController = new SchoolController();

schoolRoutes.post("/", authMiddleware, schoolController.create);

export { schoolRoutes };
