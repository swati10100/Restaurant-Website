
import Order from "../models/Order.js";
import Food from '../models/Food.js';




export const placeOrder = async (req, res) => {
    try {
        const customerId = req.customer?._id;

        if (!customerId) {
            return res.status(401).json({
                success: false,
                message: "Please login to place an order."
            });
        }

        const { items, deliveryAddress, paymentMethod } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Your cart is empty."
            });
        }

        if (items.length > 20) {
            return res.status(400).json({
                success: false,
                message: "Too many different items in one order."
            });
        }

        if (paymentMethod !== "COD") {
            return res.status(400).json({
                success: false,
                message: "Currently only Cash on Delivery is available."
            });
        }

        const requiredFields = [
            "fullName",
            "phone",
            "address",
            "city",
            "pincode"
        ];

        for (const field of requiredFields) {
            if (
                typeof deliveryAddress?.[field] !== "string" ||
                !deliveryAddress[field].trim()
            ) {
                return res.status(400).json({
                    success: false,
                    message: `Please provide ${field}.`
                });
            }
        }

        if (!/^[0-9]{10}$/.test(deliveryAddress.phone.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid 10-digit phone number."
            });
        }

        if (!/^[0-9]{6}$/.test(deliveryAddress.pincode.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid 6-digit PIN code."
            });
        }

        const quantityMap = new Map();

        for (const item of items) {
            const { foodId, quantity } = item;

            if (
                typeof foodId !== "string" ||
                !/^[0-9a-fA-F]{24}$/.test(foodId)
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid food ID."
                });
            }

            if (
                !Number.isInteger(quantity) ||
                quantity < 1 ||
                quantity > 20
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid item quantity."
                });
            }

            quantityMap.set(
                foodId,
                (quantityMap.get(foodId) || 0) + quantity
            );
        }

        const foodIds = [...quantityMap.keys()];

        const foods = await Food.find({
            _id: { $in: foodIds },
            isAvailable: true
        }).select("name price image isAvailable");

        if (foods.length !== foodIds.length) {
            return res.status(400).json({
                success: false,
                message: "Some food items are unavailable. Please update your cart."
            });
        }

        const orderItems = foods.map((food) => ({
            food: food._id,
            name: food.name,
            price: food.price,
            image: food.image,
            quantity: quantityMap.get(food._id.toString())
        }));

        const subtotal = orderItems.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );

        // Delivery charge is currently set to zero.
        const deliveryCharge = 0;
        const totalAmount = subtotal + deliveryCharge;

        const order = await Order.create({
            customer: customerId,
            items: orderItems,
            deliveryAddress: {
                fullName: deliveryAddress.fullName.trim(),
                phone: deliveryAddress.phone.trim(),
                address: deliveryAddress.address.trim(),
                city: deliveryAddress.city.trim(),
                pincode: deliveryAddress.pincode.trim()
            },
            subtotal,
            deliveryCharge,
            totalAmount,
            paymentMethod: "COD",
            paymentStatus: "Pending",
            orderStatus: "Placed"
        });

        return res.status(201).json({
            success: true,
            message: "Your order has been placed successfully.",
            order
        });

    } catch (error) {
        console.error("Place Order Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to place your order."
        });
    }
};



// Get all orders of the logged-in customer
export const getMyOrders = async (req, res) => {
    try {
        const customerId = req.customer?._id;

        if (!customerId) {
            return res.status(401).json({
                success: false,
                message: "Please login to view your orders."
            });
        }

        const orders = await Order.find({
            customer: customerId
        })
            .populate("items.food", "name price image")
            .sort({ createdAt: -1 })
            .lean();

        return res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });

    } catch (error) {
        console.error("Customer Orders Error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong while fetching your orders."
        });
    }
};

// Get a single order belonging to the logged-in customer
export const getMyOrderById = async (req, res) => {
    try {
        const customerId = req.customer?._id;
        const { orderId } = req.params;

        if (!customerId) {
            return res.status(401).json({
                success: false,
                message: "Please login to view this order."
            });
        }

        if (!orderId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order ID."
            });
        }

        const order = await Order.findOne({
            _id: orderId,
            customer: customerId
        })
            .populate("items.food", "name price image")
            .lean();

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found."
            });
        }

        return res.status(200).json({
            success: true,
            order
        });

    } catch (error) {
        console.error("Single Customer Order Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch order details."
        });
    }
};
