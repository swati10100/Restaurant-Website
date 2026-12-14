
import Order from "../models/Order.js";

// Get all customer orders for admin
export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("customer", "name email") // related data lana
            .sort({ createdAt: -1 }) // Data arrange karna
            .lean();  // Lightweight objects

        return res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });

    } catch (error) {
        console.error("Get All Orders Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch orders."
        });
    }
};
