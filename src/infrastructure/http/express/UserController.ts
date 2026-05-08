import { Request, Response } from "express";
import { randomUUID } from "crypto";
import { z } from "zod";
import type { CreateUserUseCase } from "../../../application/user/use-cases/CreateUser.js";
import type { GetUserByIdUseCase } from "../../../application/user/use-cases/GetUserById.js";

const createBody = z.object({
  name: z.string().min(1),
  email: z.string().email()
});

export class UserController {
  constructor(
    private readonly createUser: CreateUserUseCase,
    private readonly getUserById: GetUserByIdUseCase
  ) {}

  create = async (req: Request, res: Response) => {
    try {
      const body = createBody.parse(req.body);
      console.log('body', body);
      await this.createUser.execute({ id: randomUUID(), ...body });
      res.status(201).json({ ok: true });
    } catch (err: any) {
      res.status(400).json({ error: err.message ?? "Bad Request" });
    }
  };

  getById = async (req: Request, res: Response) => {
    try {
      console.log('req.params.id', req.params.id);
      const data = await this.getUserById.execute(req.params.id);
      res.json(data);
    } catch (err: any) {
      res.status(404).json({ error: err.message ?? "Not Found" });
    }
  };
}
