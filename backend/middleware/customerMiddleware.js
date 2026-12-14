
import jwt from "jsonwebtoken";
import Customer from "../models/Customer.js";

const customerMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required"
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET
    );

    if (decoded.role !== "customer") {
      return res.status(403).json({
        success: false,
        message: "Customer access only"
      });
    }

    const customer = await Customer.findById(decoded.id);

    if (!customer || !customer.isActive) {
      return res.status(401).json({
        success: false,
        message: "Invalid or inactive customer account"
      });
    }

    req.customer = customer;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired access token"
    });
  }
};

export default customerMiddleware;
