import { Router } from "express";
import { asyncHandler } from "../middleware/error.js";
import { verifyAdmin } from "../middleware/auth.js";
import * as ctrl from "../controllers/authController.js";

export const authRoutes = Router();

authRoutes.post("/login", asyncHandler(ctrl.login));
authRoutes.get("/me", verifyAdmin, asyncHandler(ctrl.me));
authRoutes.post("/logout", verifyAdmin, asyncHandler(ctrl.logout));
authRoutes.post("/users", verifyAdmin, asyncHandler(ctrl.createUser));
