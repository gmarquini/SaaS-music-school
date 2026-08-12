import { Router } from "express";
import { userRoutes } from "./userRoutes";
import { sessionRoutes } from "./sessionRoutes";
import { lessonsRoutes } from "./lessonsRoutes";
import { schoolRoutes } from "./schoolRoutes";

import { authenticatorRoute } from "./authenticatorRoute";

import { authMiddleware } from "@/middlewares/authMiddleware";

const routes = Router();

routes.use("/me", authMiddleware, authenticatorRoute);
routes.use("/user", userRoutes);
routes.use("/session", sessionRoutes);
routes.use("/course", authMiddleware, lessonsRoutes);
routes.use("/school", authMiddleware, schoolRoutes);

export { routes };
