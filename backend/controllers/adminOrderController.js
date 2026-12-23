
import Order from "../models/Order.js";

// Get all customer orders for admin
export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("customer", "name email")
            .sort({ createdAt: -1 })
            .lean();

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


// Update order status
export const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { orderStatus } = req.body;

        const allowedStatuses = [
            "Placed",
            "Shipped",
            "Out for Delivery",
            "Delivered"
        ];

        if (!allowedStatuses.includes(orderStatus)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order status."
            });
        }

        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found."
            });
        }

        if (["Delivered", "Cancelled"].includes(order.orderStatus)) {
            return res.status(400).json({
                success: false,
                message: "This order can no longer be updated."
            });
        }

        const statusFlow = [
            "Placed",
            "Shipped",
            "Out for Delivery",
            "Delivered"
        ];

        const currentIndex = statusFlow.indexOf(order.orderStatus);
        const nextIndex = statusFlow.indexOf(orderStatus);

        if (nextIndex !== currentIndex + 1) {
            return res.status(400).json({
                success: false,
                message: "Please follow the correct order status sequence."
            });
        }

        order.orderStatus = orderStatus;
        await order.save();

        return res.status(200).json({
            success: true,
            message: "Order status updated successfully.",
            order
        });

    } catch (error) {
        console.error("Update Order Status Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update order status."
        });
    }
};


// Cancel complete order
export const cancelOrder = async (req, res) => {
    try {
        const { id } = req.params;

        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found."
            });
        }

        if (["Delivered", "Cancelled"].includes(order.orderStatus)) {
            return res.status(400).json({
                success: false,
                message: "This order cannot be cancelled."
            });
        }

        order.orderStatus = "Cancelled";
        await order.save();

        return res.status(200).json({
            success: true,
            message: "Order cancelled successfully.",
            order
        });

    } catch (error) {
        console.error("Cancel Order Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to cancel order."
        });
    }
};


// Delete completed or cancelled order

export const deleteOrder = async( req , res) => {
    try {
        const {id } = req.params;

        const order = await Order.findById(id);

        if(!order) {
            return res.status(404).json({
                success:false,
                message:"Order not found."
            });
        }

        if(!["Cancelled","Delivered"].includes(order.orderStatus)) {
            return res.status(400).json({
                success:false,
                message:"Only cancelled or delivered orders can be deleted."
            });
        }

        await Order.findByIdAndDelete(id);

        return res.status(200).json({
            success:true,
            message:"Order deleted Successfully."
        });


    } catch (error) {
        console.error("Deleted Order Error:",error)

        return res.status(500).json({
            success:false,
            message:"Unable to delete order."
        });
    }
};