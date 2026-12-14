
import express from "express";

import { getAllOrders } from "../controllers/adminOrderController.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Admin authentication required
router.get("/", adminMiddleware, getAllOrders);

export default router;
