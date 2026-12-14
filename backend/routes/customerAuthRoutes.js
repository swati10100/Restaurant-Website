
import express from "express";

import {
  register,
  login,
  refresh,
  logout,
  getMe,
  logoutAll
} from "../controllers/customerAuthController.js";

import customerMiddleware from "../middleware/customerMIddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refresh);
router.post("/logout", logout);

router.get("/me", customerMiddleware, getMe);
router.post("/logout-all", customerMiddleware, logoutAll);

export default router;
