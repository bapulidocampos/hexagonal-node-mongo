import mongoose from "mongoose";

let isConnected = false;

export async function connectMongo(uri: string) {
  if (isConnected) return;

  try {
    await mongoose.connect(uri);

    mongoose.connection.on("connected", () => {
      console.log("MongoDB conectado");
    });

    mongoose.connection.on("error", (err) => {
      console.error("Error de MongoDB:", err);
    });

    isConnected = true;
    console.log("Conexión a MongoDB exitosa");
  } catch (error) {
    console.error("No se pudo conectar a MongoDB:", error);
    throw error;
  }
}
