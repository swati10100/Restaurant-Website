
import express from "express";

import {
  getMyOrders,
  getMyOrderById,
  placeOrder
} from "../controllers/customerOrderController.js";

import customerMiddleware from "../middleware/customerMIddleware.js";

const router = express.Router();

// Get all orders of logged-in customer
router.get("/", customerMiddleware, getMyOrders);

// Get single order of logged-in customer
router.get("/:orderId", customerMiddleware, getMyOrderById);
router.post('/',customerMiddleware,placeOrder);

export default router;
