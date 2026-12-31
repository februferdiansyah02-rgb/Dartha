import { Router } from "express";
import { asyncHandler } from "../middleware/error.js";
import { verifyAdmin } from "../middleware/auth.js";
import * as ctrl from "../controllers/kontenController.js";

export const kontenRoutes = Router();

kontenRoutes.get("/", asyncHandler(ctrl.getAll));
kontenRoutes.post("/pulihkan", verifyAdmin, asyncHandler(ctrl.restoreAll));
