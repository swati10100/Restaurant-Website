
import express from "express";

import {
  addFood,
  getAllFoods,
  getFoodById,
  updateFood,
  deleteFood
} from "../controllers/foodController.js";

import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getAllFoods);
router.get("/:id", getFoodById);

// Protected admin routes
router.post("/", adminMiddleware, addFood);
router.put("/:id", adminMiddleware, updateFood);
router.delete("/:id", adminMiddleware, deleteFood);

export default router;
