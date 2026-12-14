
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import readline from "readline/promises";
import { stdin as input, stdout as output } from "process";

import Admin from "../models/Admin.js";

dotenv.config();

const rl = readline.createInterface({ input, output });

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const name = await rl.question("Admin name: ");
    const email = (await rl.question("Admin email: ")).trim().toLowerCase();
    const password = await rl.question("Admin password: ");

    if (!name.trim() || !email || password.length < 12) {
      throw new Error("Enter valid details. Password must be at least 12 characters.");
    }

    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      throw new Error("An admin with this email already exists.");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await Admin.create({
      name: name.trim(),
      email,
      password: hashedPassword,
      role: "admin"
    });

    console.log("Admin account created successfully!");
  } catch (error) {
    console.error("Admin creation failed:", error.message);
  } finally {
    rl.close();
    await mongoose.disconnect();
  }
};

createAdmin();
