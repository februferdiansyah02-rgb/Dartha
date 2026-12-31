import * as ctrl from "../controllers/beritaController.js";
import { buatRuteBagian } from "./bagian.routes.js";

export const beritaRoutes = buatRuteBagian(ctrl);
