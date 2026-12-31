import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const berkasEnv = path.join(akar, ".env");
if (fs.existsSync(berkasEnv)) process.loadEnvFile(berkasEnv);
