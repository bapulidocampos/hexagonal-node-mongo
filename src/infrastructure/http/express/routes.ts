import { Router } from "express";
import type { UserController } from "./UserController.js";

export const buildRoutes = (userController: UserController) => {
  const router = Router();

  router.post("/users", userController.create);
  router.get("/users/:id", userController.getById);

  return router;
};
