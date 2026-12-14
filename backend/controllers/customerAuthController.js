
import bcrypt from "bcryptjs";
import crypto from "crypto";

import Customer from "../models/Customer.js";
import CustomerSession from "../models/CustomerSession.js";

import {
  generateCustomerAccessToken,
  generateCustomerRefreshToken,
  hashCustomerRefreshToken,
  generateCustomerTokenFamily
} from "../utils/customerTokenUtils.js";

const REFRESH_COOKIE = "firekitchen_customer_refresh";

const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  path: "/api/customer-auth",
  maxAge: 7 * 24 * 60 * 60 * 1000
};

// Register customer
export const register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required"
      });
    }

    if (password.length < 12) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 12 characters"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingCustomer = await Customer.findOne({
      email: normalizedEmail
    });

    if (existingCustomer) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const customer = await Customer.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      phone: phone?.trim() || ""
    });

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone
      }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists"
      });
    }

    console.error("Customer registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create account"
    });
  }
};

// Customer login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const customer = await Customer.findOne({
      email: email.trim().toLowerCase()
    }).select("+password");

    if (!customer || !customer.isActive) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      customer.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const refreshToken = generateCustomerRefreshToken();

    const session = await CustomerSession.create({
      customer: customer._id,
      refreshTokenHash: hashCustomerRefreshToken(refreshToken),
      tokenFamily: generateCustomerTokenFamily(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      userAgent: req.headers["user-agent"] || "",
      ipAddress: req.ip || ""
    });

    const accessToken = generateCustomerAccessToken(customer);

    res.cookie(REFRESH_COOKIE, refreshToken, refreshCookieOptions);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      accessToken,
      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone
      }
    });
  } catch (error) {
    console.error("Customer login error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to login"
    });
  }
};

// Refresh access token
export const refresh = async (req, res) => {
  try {
    const refreshToken = req.cookies[REFRESH_COOKIE];

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: "Refresh token missing"
      });
    }

    const tokenHash = hashCustomerRefreshToken(refreshToken);

    const session = await CustomerSession.findOne({
      refreshTokenHash: tokenHash
    }).select("+refreshTokenHash");

    if (!session || session.isRevoked || session.expiresAt <= new Date()) {
      res.clearCookie(REFRESH_COOKIE, {
        ...refreshCookieOptions,
        maxAge: undefined
      });

      return res.status(401).json({
        success: false,
        message: "Session expired or invalid"
      });
    }

    const customer = await Customer.findById(session.customer);

    if (!customer || !customer.isActive) {
      session.isRevoked = true;
      await session.save();

      return res.status(401).json({
        success: false,
        message: "Customer account unavailable"
      });
    }

    const newRefreshToken = generateCustomerRefreshToken();

    session.refreshTokenHash = hashCustomerRefreshToken(newRefreshToken);
    session.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await session.save();

    res.cookie(REFRESH_COOKIE, newRefreshToken, refreshCookieOptions);

    return res.status(200).json({
      success: true,
      accessToken: generateCustomerAccessToken(customer)
    });
  } catch (error) {
    console.error("Customer refresh error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to refresh session"
    });
  }
};

// Get customer profile
export const getMe = async (req, res) => {
  return res.status(200).json({
    success: true,
    customer: {
      id: req.customer._id,
      name: req.customer.name,
      email: req.customer.email,
      phone: req.customer.phone
    }
  });
};

// Logout current session
export const logout = async (req, res) => {
  try {
    const refreshToken = req.cookies[REFRESH_COOKIE];

    if (refreshToken) {
      await CustomerSession.updateOne(
        {
          refreshTokenHash: hashCustomerRefreshToken(refreshToken)
        },
        {
          $set: { isRevoked: true }
        }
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
    console.error("Customer logout error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to logout"
    });
  }
};

// Logout from all devices
export const logoutAll = async (req, res) => {
  try {
    await CustomerSession.updateMany(
      {
        customer: req.customer._id,
        isRevoked: false
      },
      {
        $set: { isRevoked: true }
      }
    );

    res.clearCookie(REFRESH_COOKIE, {
      ...refreshCookieOptions,
      maxAge: undefined
    });

    return res.status(200).json({
      success: true,
      message: "Logged out from all devices"
    });
  } catch (error) {
    console.error("Customer logout all error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to logout from all devices"
    });
  }
};
