import "./config/env.js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { SUPABASE_URL, BUCKET_GAMBAR } from "./config/supabase.js";
import { errorHandler } from "./middleware/error.js";
import { authRoutes } from "./routes/auth.routes.js";
import { kontenRoutes } from "./routes/konten.routes.js";
import { profilRoutes } from "./routes/profil.routes.js";
import { statistikRoutes } from "./routes/statistik.routes.js";
import { beritaRoutes } from "./routes/berita.routes.js";
import { prestasiRoutes } from "./routes/prestasi.routes.js";
import { galeriRoutes } from "./routes/galeri.routes.js";
import { programRoutes } from "./routes/program.routes.js";
import { uploadRoutes } from "./routes/upload.routes.js";

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", process.env.CORS_ORIGIN || "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.use(express.json({ limit: "12mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, supabase: SUPABASE_URL, bucket: BUCKET_GAMBAR });
});

app.use("/api/auth", authRoutes);
app.use("/api/konten", kontenRoutes);
app.use("/api/profil", profilRoutes);
app.use("/api/statistik", statistikRoutes);
app.use("/api/berita", beritaRoutes);
app.use("/api/prestasi", prestasiRoutes);
app.use("/api/galeri", galeriRoutes);
app.use("/api/program", programRoutes);
app.use("/api/upload", uploadRoutes);

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist");
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^\/(?!api).*/, (_req, res) => res.sendFile(path.join(dist, "index.html")));
}

app.use((_req, res) => res.status(404).json({ error: "Endpoint tidak ditemukan." }));
app.use(errorHandler);

app.listen(port, () => {
  console.log(`API berjalan di http://localhost:${port}/api`);
});
