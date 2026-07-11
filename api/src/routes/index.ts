import { Router } from "express";
import { userRoutes } from "./userRoutes";
import { sessionRoutes } from "./sessionRoutes";
import { coursesRoutes } from "./coursesRoutes";
import { schoolRoutes } from "./schoolRoutes";

import { authMiddleware } from "@/middlewares/authMiddleware";

const routes = Router();

routes.use("/user", userRoutes);
routes.use("/session", sessionRoutes);
routes.use("/course", authMiddleware, coursesRoutes);
routes.use("/school", authMiddleware, schoolRoutes);

export { routes };
