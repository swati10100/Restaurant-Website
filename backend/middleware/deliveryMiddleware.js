
import jwt from "jsonwebtoken";
import DeliveryAgent from "../models/DeliveryAgent.js";

const deliveryMiddleware = async (req, res, next) => {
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

    const deliveryAgent = await DeliveryAgent.findById(decoded.id);

    if (
      !deliveryAgent ||
      !deliveryAgent.isActive ||
      deliveryAgent.role !== "delivery" ||
      decoded.role !== "delivery"
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid or inactive delivery agent"
      });
    }

    req.deliveryAgent = deliveryAgent;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired access token"
    });
  }
};

export default deliveryMiddleware;
