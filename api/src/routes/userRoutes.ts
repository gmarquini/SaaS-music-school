import { Router } from "express";

const userRoutes = Router();

userRoutes.get("/", (req, res) => {
  res.send("Voce chegou aqui");
});

export { userRoutes };
