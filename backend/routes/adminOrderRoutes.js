
import express from "express";

import {
    getAllOrders,
    updateOrderStatus,
    cancelOrder
} from "../controllers/adminOrderController.js";

import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Get all orders
router.get("/", adminMiddleware, getAllOrders);

// Update order status
router.patch("/:id/status", adminMiddleware, updateOrderStatus);

// Cancel complete order
router.patch("/:id/cancel", adminMiddleware, cancelOrder);

export default router;
