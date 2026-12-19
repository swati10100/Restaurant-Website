
import jwt from "jsonwebtoken";
import crypto from "crypto";


export const generateCustomerAccessToken = (customer) => {
  return jwt.sign(
    {
      id: customer._id,
      role: "customer"
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || "15m"
    }
  );
};

export const generateCustomerRefreshToken = () => {
  return crypto.randomBytes(64).toString("hex");
};

export const hashCustomerRefreshToken = (token) => {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
};

export const generateCustomerTokenFamily = () => {
  return crypto.randomUUID();
};
