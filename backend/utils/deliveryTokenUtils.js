
import jwt from "jsonwebtoken";
import crypto from "crypto";

export const generateDeliveryAccessToken = (deliveryAgent) => {
  return jwt.sign(
    {
      id: deliveryAgent._id,
      role: "delivery"
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || "15m"
    }
  );
};

export const generateDeliveryRefreshToken = () => {
  return crypto.randomBytes(64).toString("hex");
};

export const hashDeliveryRefreshToken = (token) => {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
};

export const generateDeliveryTokenFamily = () => {
  return crypto.randomUUID();
};
