import { ambilSemua, pulihkanSemua } from "../services/kontenService.js";

export async function getAll(_req, res) {
  res.json(await ambilSemua());
}

export async function restoreAll(_req, res) {
  res.json(await pulihkanSemua());
}
