import { Router } from "express";
import express from "express";
import { asyncHandler } from "../middleware/error.js";
import { verifyAdmin } from "../middleware/auth.js";
import * as ctrl from "../controllers/uploadController.js";

export const uploadRoutes = Router();

uploadRoutes.post(
  "/",
  verifyAdmin,
  express.raw({ type: "image/*", limit: "10mb" }),
  express.json({ limit: "12mb" }),
  asyncHandler(ctrl.upload)
);
uploadRoutes.delete("/", verifyAdmin, express.json(), asyncHandler(ctrl.remove));
