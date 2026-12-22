import Order from '../models/Order.js';
import bcrypt from "bcryptjs";
import DeliveryAgent from "../models/DeliveryAgent.js";

// Create Delivery Agent
export const createDeliveryAgent = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required."
      });
    }

    const existingAgent = await DeliveryAgent.findOne({
      email: email.trim().toLowerCase()
    });

    if (existingAgent) {
      return res.status(409).json({
        success: false,
        message: "Delivery agent with this email already exists."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const deliveryAgent = await DeliveryAgent.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      password: hashedPassword
    });

    return res.status(201).json({
      success: true,
      message: "Delivery agent created successfully.",
      deliveryAgent: {
        id: deliveryAgent._id,
        name: deliveryAgent.name,
        email: deliveryAgent.email,
        phone: deliveryAgent.phone,
        role: deliveryAgent.role
      }
    });

  } catch (error) {
    console.error("Create Delivery Agent Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create delivery agent."
    });
  }
};




// Assign Delivery Agent to Order
export const assignDeliveryAgent = async (req, res) => {
  try {
    const { orderId, deliveryAgentId } = req.body;

    if (!orderId || !deliveryAgentId) {
      return res.status(400).json({
        success: false,
        message: "Order ID and Delivery Agent ID are required."
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found."
      });
    }

    if (["Delivered", "Cancelled"].includes(order.orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "This order cannot be assigned."
      });
    }

    const deliveryAgent = await DeliveryAgent.findOne({
      _id: deliveryAgentId,
      isActive: true,
      role: "delivery"
    });

    if (!deliveryAgent) {
      return res.status(404).json({
        success: false,
        message: "Active delivery agent not found."
      });
    }

    order.deliveryAgent = deliveryAgent._id;
    await order.save();

    return res.status(200).json({
      success: true,
      message: "Delivery agent assigned successfully.",
      order
    });

  } catch (error) {
    console.error("Assign Delivery Agent Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to assign delivery agent."
    });
  }
};


// Get All Delivery Agents
export const getDeliveryAgents = async (req, res) => {
  try {
    const deliveryAgents = await DeliveryAgent.find()
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      deliveryAgents
    });

  } catch (error) {
    console.error("Get Delivery Agents Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch delivery agents."
    });
  }
};



