import mongoose from "mongoose";

const RequestSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    age: {
      type: Number,
      required: true,
      min: 0,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    serviceType: {
      type: String,
      required: true,
      trim: true,
    },
    serviceCategory: {
      type: String,
      required: true,
      trim: true,
    },
    preferredDate: {
      type: Date,
      required: true,
    },
    preferredTime: {
      type: String,
      required: true,
      trim: true, // e.g., "13:00"
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
    documentUrl: {
      type: String,
      trim: true,
    },
    paymentMethod: {
      type: String,
      enum: ["stripe", "paypal", "mobile", "none"],
      default: "none",
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    transactionId: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: [
        "pending",
        "in_progress",
        "approved",
        "rejected",
        "completed",
        "confirmed",
      ],
      default: "pending",
    },
  },
  {
    timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" },
  }
);

const Request = mongoose.model("Request", RequestSchema);

export default Request;
