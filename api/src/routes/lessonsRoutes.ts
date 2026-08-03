import { Router } from "express";
import { LessonsController } from "@/controllers/lessonsController";

const lessonsRoutes = Router();
const lessonsController = new LessonsController();

lessonsRoutes.post("/", lessonsController.create);
lessonsRoutes.get("/", lessonsController.index);
lessonsRoutes.get("/:id", lessonsController.show);
lessonsRoutes.patch("/:id", lessonsController.update);
lessonsRoutes.delete("/:id", lessonsController.remove);

lessonsRoutes.post("/:courseId/:studentId", lessonsController.addStudent);
lessonsRoutes.delete("/:courseId/:studentId", lessonsController.removeStudent);

export { lessonsRoutes };
