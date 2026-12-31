import { Router } from "express";
import { asyncHandler } from "../middleware/error.js";
import { verifyAdmin } from "../middleware/auth.js";
import * as ctrl from "../controllers/bagianController.js";

export function buatRuteBagian(controller) {
  const r = Router();
  r.get("/", asyncHandler(controller.list));
  r.get("/:id", asyncHandler(controller.getById));
  r.post("/", verifyAdmin, asyncHandler(controller.create));
  r.put("/", verifyAdmin, asyncHandler(controller.replaceAll));
  r.put("/:id", verifyAdmin, asyncHandler(controller.update));
  r.delete("/:id", verifyAdmin, asyncHandler(controller.remove));
  r.post("/pulihkan", verifyAdmin, asyncHandler(controller.restore));
  return r;
}
