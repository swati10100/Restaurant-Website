
import express from "express";

import {
  createDeliveryAgent,
  assignDeliveryAgent,
  getDeliveryAgents
} from "../controllers/adminDeliveryController.js";

import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Admin Protected Route
router.post(
  "/agents",
  adminMiddleware,
  createDeliveryAgent
);

router.patch(
  "/assign",
  adminMiddleware,
  assignDeliveryAgent
);

router.get("/agents", adminMiddleware, getDeliveryAgents);

export default router;
