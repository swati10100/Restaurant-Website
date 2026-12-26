
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import foodRoutes from "./routes/foodRoutes.js";
import authRoutes from './routes/authRoutes.js';
import customerAuthRoutes from "./routes/customerAuthRoutes.js";
import adminOrderRoutes from "./routes/adminOrderRoutes.js";
import customerOrderRoutes from "./routes/customerOrderRoutes.js";
import deliveryAuthRoutes from "./routes/deliveryAuthRoute.js";
import adminDeliveryRoutes from "./routes/adminDeliveryRoute.js";
import deliveryOrderRoutes from "./routes/deliveryOrderRoute.js";

dotenv.config();

const app = express();

// Middlewares
const allowedOrigins = [
    "http://localhost:5173",
    "https://firekitchen.onrender.com",
    "https://restaurant-website-upmc.onrender.com",
    "https://romano-demo.onrender.com",
    "https://romano.onrender.com"
];

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

// Mountings...

app.use(express.json());
app.use(cookieParser());
app.use('/api/auth',authRoutes);
app.use('/api/foods', foodRoutes);
app.use("/api/customer-auth", customerAuthRoutes);
app.use("/api/customer/orders", customerOrderRoutes);
app.use("/api/admin/orders", adminOrderRoutes);
app.use("/api/delivery-auth", deliveryAuthRoutes);
app.use("/api/admin/delivery", adminDeliveryRoutes);
app.use("/api/delivery/orders", deliveryOrderRoutes);

// Test Route
app.get("/", (req, res) => {
    res.send("Restaurant Website Backend is Running!");
});

// Server
const PORT = process.env.PORT || 5000;

await connectDB();


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
