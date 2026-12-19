
import mongoose from "mongoose";

const deliveryAgentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    password: {
      type: String,
      required: true,
      select: false
    },
    role: {
      type: String,
      enum: ["delivery"],
      default: "delivery"
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

const DeliveryAgent =
  mongoose.models.DeliveryAgent ||
  mongoose.model("DeliveryAgent", deliveryAgentSchema);

export default DeliveryAgent;
