
import express from "express";

import {
  addFood,
  getAllFoods,
  getFoodById,
  updateFood,
  deleteFood
} from "../controllers/foodController.js";

const router = express.Router();

// Get all foods
router.get("/", getAllFoods);

// Get single food
router.get("/:id", getFoodById);

// Add food
router.post("/", addFood);

// Update food
router.put("/:id", updateFood);

// Delete food
router.delete("/:id", deleteFood);

export default router;
