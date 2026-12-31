import "../config/env.js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const url = (process.env.DATABASE_URL || "").trim();

if (!url) {
  console.error("DATABASE_URL belum diisi di .env (Connect → Database di dashboard Supabase).");
  process.exit(1);
}

const sql = fs.readFileSync(path.join(akar, "supabase", "schema.sql"), "utf8");
const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });

try {
  await client.connect();
  await client.query(sql);
  const { rows } = await client.query(
    "select tablename from pg_tables where schemaname = 'public' order by tablename"
  );
  console.log("Schema berhasil dijalankan. Tabel:", rows.map((r) => r.tablename).join(", "));
} finally {
  await client.end();
}
