
import crypto from "crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import Admin from "../models/Admin.js";
import AdminSession from "../models/AdminSession.js";

import {
  generateAccessToken,
  generateRefreshToken,
  hashRefreshToken,
  generateTokenFamily
} from "../utils/tokenUtils.js";

const REFRESH_COOKIE = "firekitchen_refresh";

const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  path: "/api/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000
};

// Admin Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const admin = await Admin.findOne({
      email: email.toLowerCase().trim()
    }).select("+password");

    if (!admin || !admin.isActive) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    console.log("ADMIN LOGIN DEBUG:", {
      email: admin.email,
      active: admin.isActive,
      passwordMatch: isMatch
    });

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const refreshToken = generateRefreshToken();
    const tokenFamily = generateTokenFamily();

    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await AdminSession.create({
      admin: admin._id,
      refreshTokenHash: hashRefreshToken(refreshToken),
      tokenFamily,
      expiresAt,
      userAgent: req.get("user-agent") || "",
      ipAddress: req.ip || ""
    });

    const accessToken = generateAccessToken(admin);

    res.cookie(REFRESH_COOKIE, refreshToken, refreshCookieOptions);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      accessToken,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Login failed"
    });
  }
};

// Refresh Access Token
export const refresh = async (req, res) => {
  try {
    const refreshToken = req.cookies?.[REFRESH_COOKIE];

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: "Refresh token missing"
      });
    }

    const tokenHash = hashRefreshToken(refreshToken);

    const session = await AdminSession.findOne({
      refreshTokenHash: tokenHash
    }).select("+refreshTokenHash");

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Invalid refresh token"
      });
    }

    if (session.isRevoked || session.expiresAt <= new Date()) {
      await AdminSession.updateMany(
        { tokenFamily: session.tokenFamily },
        { isRevoked: true }
      );

      res.clearCookie(REFRESH_COOKIE, refreshCookieOptions);

      return res.status(401).json({
        success: false,
        message: "Session expired or revoked"
      });
    }

    const admin = await Admin.findById(session.admin);

    if (!admin || !admin.isActive) {
      await AdminSession.updateMany(
        { tokenFamily: session.tokenFamily },
        { isRevoked: true }
      );

      res.clearCookie(REFRESH_COOKIE, refreshCookieOptions);

      return res.status(401).json({
        success: false,
        message: "Admin account is inactive"
      });
    }

    const newRefreshToken = generateRefreshToken();

    session.refreshTokenHash = hashRefreshToken(newRefreshToken);
    session.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await session.save();

    const accessToken = generateAccessToken(admin);

    res.cookie(REFRESH_COOKIE, newRefreshToken, refreshCookieOptions);

    return res.status(200).json({
      success: true,
      accessToken
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to refresh session"
    });
  }
};

// Current Admin
export const getMe = async (req, res) => {
  return res.status(200).json({
    success: true,
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role
    }
  });
};

// Logout Current Session
export const logout = async (req, res) => {
  try {
    const refreshToken = req.cookies?.[REFRESH_COOKIE];

    if (refreshToken) {
      await AdminSession.findOneAndUpdate(
        { refreshTokenHash: hashRefreshToken(refreshToken) },
        { isRevoked: true }
      );
    }

    res.clearCookie(REFRESH_COOKIE, refreshCookieOptions);

    return res.status(200).json({
      success: true,
      message: "Logged out successfully"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Logout failed"
    });
  }
};

// Logout All Sessions
export const logoutAll = async (req, res) => {
  try {
    await AdminSession.updateMany(
      { admin: req.admin._id },
      { isRevoked: true }
    );

    res.clearCookie(REFRESH_COOKIE, refreshCookieOptions);

    return res.status(200).json({
      success: true,
      message: "All sessions logged out"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to logout all sessions"
    });
  }
};

// Active Sessions
export const getSessions = async (req, res) => {
  try {
    const sessions = await AdminSession.find({
      admin: req.admin._id,
      isRevoked: false,
      expiresAt: { $gt: new Date() }
    }).select("userAgent ipAddress createdAt expiresAt");

    return res.status(200).json({
      success: true,
      sessions
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch sessions"
    });
  }
};
