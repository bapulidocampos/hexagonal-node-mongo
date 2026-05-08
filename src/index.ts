import "dotenv/config";
import { createServer } from "./infrastructure/http/express/server.js";
import { buildContainer } from "./container/index.js";
import { connectMongo } from "./infrastructure/db/mongooseClient.js";

const PORT = Number(process.env.PORT ?? 3300);
const MONGO_URI = process.env.MONGODB_URI;

const { userController } = buildContainer();

const app = createServer(userController);
app.listen(PORT, () => {
  console.log(`API lista: http://localhost:${PORT}/api  (health: /api/health)`);
});

if (MONGO_URI) {
  connectMongo(MONGO_URI)
    .then(() => console.log("Mongo conectado"))
    .catch((e) => console.error("Error conectando a Mongo:", e?.message || e));
} else {
  console.warn("⚠️  MONGO_URI no está definido en .env; la API corre, pero la DB no.");
}
