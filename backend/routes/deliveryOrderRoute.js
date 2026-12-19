
import express from "express";

import {
  getMyDeliveries,
  markOrderDelivered
} from "../controllers/deliveryOrderController.js";

import deliveryMiddleware from "../middleware/deliveryMiddleware.js";

const router = express.Router();

// Get assigned deliveries
router.get("/", deliveryMiddleware, getMyDeliveries);

// Mark assigned order as delivered
router.patch(
  "/:id/delivered",
  deliveryMiddleware,
  markOrderDelivered
);

export default router;
