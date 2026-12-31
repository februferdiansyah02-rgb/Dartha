import { Router } from "express";
import { asyncHandler } from "../middleware/error.js";
import { verifyAdmin } from "../middleware/auth.js";
import * as ctrl from "../controllers/profilController.js";

export const profilRoutes = Router();

profilRoutes.get("/", asyncHandler(ctrl.getProfil));
profilRoutes.put("/", verifyAdmin, asyncHandler(ctrl.upsertProfil));
profilRoutes.post("/pulihkan", verifyAdmin, asyncHandler(ctrl.restoreProfil));
