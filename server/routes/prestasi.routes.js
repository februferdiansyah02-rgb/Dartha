import * as ctrl from "../controllers/prestasiController.js";
import { buatRuteBagian } from "./bagian.routes.js";

export const prestasiRoutes = buatRuteBagian(ctrl);
