
import express from "express";

import {
  login,
  refresh,
  logout,
  getMe,
  logoutAll,
  getSessions
} from "../controllers/authController.js";

import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Public routes
router.post("/login", login);
router.post("/refresh", refresh);
router.post("/logout", logout);

// Protected routes
router.get("/me", adminMiddleware, getMe);
router.post("/logout-all", adminMiddleware, logoutAll);
router.get("/sessions", adminMiddleware, getSessions);

export default router;
