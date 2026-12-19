
import bcrypt from "bcryptjs";

import DeliveryAgent from "../models/DeliveryAgent.js";
import DeliveryAgentSession from "../models/DeliveryAgentSession.js";

import {
  generateDeliveryAccessToken,
  generateDeliveryRefreshToken,
  hashDeliveryRefreshToken,
  generateDeliveryTokenFamily
} from "../utils/deliveryTokenUtils.js";

const REFRESH_COOKIE = "firekitchen_delivery_refresh";

const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  path: "/api/delivery-auth",
  maxAge: 7 * 24 * 60 * 60 * 1000
};

// Delivery Agent Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const deliveryAgent = await DeliveryAgent.findOne({
      email: email.trim().toLowerCase()
    }).select("+password");

    if (!deliveryAgent || !deliveryAgent.isActive) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      deliveryAgent.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const refreshToken = generateDeliveryRefreshToken();

    await DeliveryAgentSession.create({
      deliveryAgent: deliveryAgent._id,
      refreshTokenHash: hashDeliveryRefreshToken(refreshToken),
      tokenFamily: generateDeliveryTokenFamily(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      userAgent: req.headers["user-agent"] || "",
      ipAddress: req.ip || ""
    });

    const accessToken = generateDeliveryAccessToken(deliveryAgent);

    res.cookie(REFRESH_COOKIE, refreshToken, refreshCookieOptions);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      accessToken,
      deliveryAgent: {
        id: deliveryAgent._id,
        name: deliveryAgent.name,
        email: deliveryAgent.email,
        phone: deliveryAgent.phone,
        role: deliveryAgent.role
      }
    });
  } catch (error) {
    console.error("Delivery login error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to login"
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

    const tokenHash = hashDeliveryRefreshToken(refreshToken);

    const session = await DeliveryAgentSession.findOne({
      refreshTokenHash: tokenHash
    }).select("+refreshTokenHash");

    if (!session) {
      res.clearCookie(REFRESH_COOKIE, {
        ...refreshCookieOptions,
        maxAge: undefined
      });

      return res.status(401).json({
        success: false,
        message: "Invalid refresh token"
      });
    }

    if (session.isRevoked || session.expiresAt <= new Date()) {
      await DeliveryAgentSession.updateMany(
        { tokenFamily: session.tokenFamily },
        { isRevoked: true }
      );

      res.clearCookie(REFRESH_COOKIE, {
        ...refreshCookieOptions,
        maxAge: undefined
      });

      return res.status(401).json({
        success: false,
        message: "Session expired or revoked"
      });
    }

    const deliveryAgent = await DeliveryAgent.findById(
      session.deliveryAgent
    );

    if (!deliveryAgent || !deliveryAgent.isActive) {
      await DeliveryAgentSession.updateMany(
        { tokenFamily: session.tokenFamily },
        { isRevoked: true }
      );

      res.clearCookie(REFRESH_COOKIE, {
        ...refreshCookieOptions,
        maxAge: undefined
      });

      return res.status(401).json({
        success: false,
        message: "Delivery agent account unavailable"
      });
    }

    const newRefreshToken = generateDeliveryRefreshToken();

    session.refreshTokenHash = hashDeliveryRefreshToken(newRefreshToken);
    session.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await session.save();

    res.cookie(REFRESH_COOKIE, newRefreshToken, refreshCookieOptions);

    return res.status(200).json({
      success: true,
      accessToken: generateDeliveryAccessToken(deliveryAgent)
    });
  } catch (error) {
    console.error("Delivery refresh error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to refresh session"
    });
  }
};

// Current Delivery Agent
export const getMe = async (req, res) => {
  return res.status(200).json({
    success: true,
    deliveryAgent: {
      id: req.deliveryAgent._id,
      name: req.deliveryAgent.name,
      email: req.deliveryAgent.email,
      phone: req.deliveryAgent.phone,
      role: req.deliveryAgent.role
    }
  });
};

// Logout Current Session
export const logout = async (req, res) => {
  try {
    const refreshToken = req.cookies?.[REFRESH_COOKIE];

    if (refreshToken) {
      await DeliveryAgentSession.findOneAndUpdate(
        {
          refreshTokenHash: hashDeliveryRefreshToken(refreshToken)
        },
        { isRevoked: true }
      );
    }

    res.clearCookie(REFRESH_COOKIE, {
      ...refreshCookieOptions,
      maxAge: undefined
    });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully"
    });
  } catch (error) {
    console.error("Delivery logout error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to logout"
    });
  }
};

// Logout All Sessions
export const logoutAll = async (req, res) => {
  try {
    await DeliveryAgentSession.updateMany(
      {
        deliveryAgent: req.deliveryAgent._id,
        isRevoked: false
      },
      { isRevoked: true }
    );

    res.clearCookie(REFRESH_COOKIE, {
      ...refreshCookieOptions,
      maxAge: undefined
    });

    return res.status(200).json({
      success: true,
      message: "All sessions logged out"
    });
  } catch (error) {
    console.error("Delivery logout all error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to logout all sessions"
    });
  }
};

// Active Sessions
export const getSessions = async (req, res) => {
  try {
    const sessions = await DeliveryAgentSession.find({
      deliveryAgent: req.deliveryAgent._id,
      isRevoked: false,
      expiresAt: { $gt: new Date() }
    }).select("userAgent ipAddress createdAt expiresAt");

    return res.status(200).json({
      success: true,
      sessions
    });
  } catch (error) {
    console.error("Delivery sessions error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch sessions"
    });
  }
};
