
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

dotenv.config();

const app = express();

// Middlewares
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use('/api/auth',authRoutes);
app.use('/api/foods', foodRoutes);
app.use("/api/customer-auth", customerAuthRoutes);
app.use("/api/customer/orders", customerOrderRoutes);
app.use("/api/admin/orders", adminOrderRoutes);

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
