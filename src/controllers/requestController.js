import { validationResult, body } from "express-validator";
import Request from "../models/Request.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { ensureTimeSlotAvailable } from "../services/timeSlotService.js";
import { uploadDocumentToCloudinary } from "../services/uploadService.js";
import {
  sendAdminNewRequestEmail,
  buildWhatsAppSummary,
} from "../services/notificationService.js";

// Validation rules for creating a request
const createRequestValidation = [
  body("fullName").isString().trim().isLength({ min: 2 }).withMessage("Full name is required."),
  body("age").isInt({ min: 0 }).withMessage("Valid age is required."),
  body("phone").isString().trim().isLength({ min: 5 }).withMessage("Valid phone is required."),
  body("location").isString().trim().notEmpty().withMessage("Location is required."),
  body("serviceType").isString().trim().notEmpty().withMessage("Service type is required."),
  body("serviceCategory").isString().trim().notEmpty().withMessage("Service category is required."),
  body("preferredDate").isISO8601().toDate().withMessage("Valid preferred date is required."),
  body("preferredTime").isString().trim().notEmpty().withMessage("Preferred time is required."),
  body("paymentMethod")
    .optional()
    .isIn(["stripe", "paypal", "mobile", "none"])
    .withMessage("Invalid payment method."),
];

// POST /api/requests
const createRequest = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, "Validation failed", errors.array());
  }

  const {
    fullName,
    age,
    phone,
    location,
    serviceType,
    serviceCategory,
    preferredDate,
    preferredTime,
    description,
    paymentMethod = "none",
  } = req.body;

  // Enforce time-slot capacity rule
  await ensureTimeSlotAvailable(preferredDate, preferredTime);

  // Upload document if provided
  let documentUrl = null;
  if (req.file) {
    documentUrl = await uploadDocumentToCloudinary(req.file);
  }

  const requestDoc = await Request.create({
    fullName,
    age,
    phone,
    location,
    serviceType,
    serviceCategory,
    preferredDate,
    preferredTime,
    description,
    documentUrl,
    paymentMethod,
    paymentStatus: "pending",
    status: "pending",
  });

  // Notify admin (non-blocking but awaited here for simplicity)
  await sendAdminNewRequestEmail(requestDoc);
  const whatsappSummary = buildWhatsAppSummary(requestDoc);

  res.status(201).json({
    message: "Request created successfully.",
    data: requestDoc,
    whatsappSummary,
  });
});

export { createRequestValidation, createRequest };


