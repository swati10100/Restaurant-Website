
import Order from "../models/Order.js";

// Get Delivery Agent Orders
export const getMyDeliveries = async (req, res) => {
  try {
    const agentId = req.deliveryAgent._id;

    const pendingDeliveries = await Order.find({
      deliveryAgent: agentId,
      orderStatus: {
        $in: ["Placed", "Shipped", "Out for Delivery"]
      }
    })
      .populate("customer", "name email")
      .sort({ createdAt: -1 })
      .lean();

    const deliveredOrders = await Order.find({
      deliveryAgent: agentId,
      orderStatus: "Delivered"
    })
      .populate("customer", "name email")
      .sort({ updatedAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      pendingDeliveries,
      deliveredOrders
    });

  } catch (error) {
    console.error("Get My Deliveries Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch deliveries."
    });
  }
};



export const markOrderDelivered = async (req, res) => {
  try {
    const { id } = req.params;
    const agentId = req.deliveryAgent._id;

    const order = await Order.findOne({
      _id: id,
      deliveryAgent: agentId
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Assigned order not found."
      });
    }

    if (order.orderStatus !== "Out for Delivery") {
      return res.status(400).json({
        success: false,
        message: "Only out-for-delivery orders can be marked as delivered."
      });
    }

    order.orderStatus = "Delivered";
    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order marked as delivered successfully.",
      order
    });

  } catch (error) {
    console.error("Mark Order Delivered Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update delivery status."
    });
  }
};

