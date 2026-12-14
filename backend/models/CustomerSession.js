
import mongoose from "mongoose";

const customerSessionSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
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

customerSessionSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);

const CustomerSession = mongoose.model(
  "CustomerSession",
  customerSessionSchema
);

export default CustomerSession;
