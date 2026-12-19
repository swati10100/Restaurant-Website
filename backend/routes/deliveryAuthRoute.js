
import express from "express";

import {
  login,
  refresh,
  logout,
  getMe,
  logoutAll,
  getSessions
} from "../controllers/deliveryAuthController.js";

import deliveryMiddleware from "../middleware/deliveryMiddleware.js";

const router = express.Router();

// Public routes
router.post("/login", login);
router.post("/refresh", refresh);
router.post("/logout", logout);

// Protected routes
router.get("/me", deliveryMiddleware, getMe);
router.post("/logout-all", deliveryMiddleware, logoutAll);
router.get("/sessions", deliveryMiddleware, getSessions);

export default router;
