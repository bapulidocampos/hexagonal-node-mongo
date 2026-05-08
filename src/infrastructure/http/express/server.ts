import express from "express";
import cors from "cors";
import { buildRoutes } from "./routes.js";
import type { UserController } from "./UserController.js";

export function createServer(userController: UserController) {
  const app = express();

  app.use(cors({ origin: true, credentials: true }));
  app.use(express.json());

  app.use((req, res, next) => {
    const t0 = Date.now();
    res.on("finish", () => {
      console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - t0}ms)`);
    });
    next();
  });

  app.get("/api/health", (_req, res) => res.json({ ok: true }));
  app.use("/api", buildRoutes(userController));

  app.use((req, res) => res.status(404).json({ error: "Not Found", path: req.originalUrl }));

  app.use((err: any, _req: any, res: any, _next: any) => {
    console.error("Unhandled error:", err);
    res.status(err?.statusCode ?? 500).json({ error: err?.message ?? "Internal Server Error" });
  });

  return app;
}
