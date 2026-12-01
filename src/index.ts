import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "node:path";
import routes from "./routes/index.js";
import { notFound, errorHandler } from "./middlewares/errorHandler.js";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// CORS: izinkan front-end React (Vite) memanggil API ini
app.use(cors({ origin: process.env.FRONTEND_URL ?? "http://localhost:5173" }));

app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public"))); // tampilan lama, opsional
app.use("/api", routes);
app.use("/api", notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Mood Jar API berjalan di http://localhost:${PORT}`);
});