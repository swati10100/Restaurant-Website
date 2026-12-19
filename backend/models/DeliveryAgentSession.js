
import mongoose from "mongoose";

const deliveryAgentSessionSchema = new mongoose.Schema(
  {
    deliveryAgent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DeliveryAgent",
      required: true,
      index: true
    },
    refreshTokenHash: {
      type: String,
      required: true,
      select: false
    },
    tokenFamily: {
      type: String,
      required: true,
      index: true
    },
    expiresAt: {
      type: Date,
      required: true
    },
    isRevoked: {
      type: Boolean,
      default: false
    },
    userAgent: {
      type: String,
      default: ""
    },
    ipAddress: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

deliveryAgentSessionSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);

const DeliveryAgentSession = mongoose.model(
  "DeliveryAgentSession",
  deliveryAgentSessionSchema
);

export default DeliveryAgentSession;
