import { validationResult, body } from "express-validator";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";
import Request from "../models/Request.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";

// Validation rules
const loginValidation = [
  body("email").isEmail().withMessage("Valid email is required."),
  body("password").isString().isLength({ min: 6 }).withMessage("Password is required."),
];

// POST /api/admin/login
const login = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, "Validation failed", errors.array());
  }

  const { email, password } = req.body;

  const admin = await Admin.findOne({ email });
  if (!admin) {
    throw new ApiError(401, "Invalid credentials");
  }

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) {
    throw new ApiError(401, "Invalid credentials");
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  const token = jwt.sign(
    {
      id: admin._id,
      role: admin.role,
    },
    secret,
    { expiresIn: "7d" }
  );

  res.status(200).json({
    token,
    admin: {
      id: admin._id,
      email: admin.email,
      role: admin.role,
    },
  });
});

// GET /api/admin/requests
const getAllRequests = asyncHandler(async (_req, res) => {
  const requests = await Request.find().sort({ createdAt: -1 });
  res.json({ data: requests });
});

// GET /api/admin/requests/:id
const getRequestById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const requestDoc = await Request.findById(id);
  if (!requestDoc) {
    throw new ApiError(404, "Request not found");
  }
  res.json({ data: requestDoc });
});

// PATCH /api/admin/requests/:id/status
const updateRequestStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const allowedStatuses = [
    "pending",
    "in_progress",
    "approved",
    "rejected",
    "completed",
    "confirmed",
  ];

  if (!allowedStatuses.includes(status)) {
    throw new ApiError(400, "Invalid status value");
  }

  const requestDoc = await Request.findByIdAndUpdate(
    id,
    { status },
    { new: true }
  );

  if (!requestDoc) {
    throw new ApiError(404, "Request not found");
  }

  res.json({
    message: "Status updated successfully",
    data: requestDoc,
  });
});

// GET /api/admin/stats
const getStats = asyncHandler(async (_req, res) => {
  const totalRequests = await Request.countDocuments();
  const paidRequests = await Request.countDocuments({ paymentStatus: "paid" });
  const pendingRequests = await Request.countDocuments({ status: "pending" });
  const completedRequests = await Request.countDocuments({
    status: "completed",
  });

  res.json({
    totalRequests,
    paidRequests,
    pendingRequests,
    completedRequests,
  });
});

export {
  loginValidation,
  login,
  getAllRequests,
  getRequestById,
  updateRequestStatus,
  getStats,
};


