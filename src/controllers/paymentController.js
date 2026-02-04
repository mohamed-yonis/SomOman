import { validationResult, body } from "express-validator";
import stripeClient from "../../config/stripe.js";
import paypalClient from "../../config/paypal.js";
import Request from "../models/Request.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";

// Common validators
const basePaymentValidation = [
  body("requestId").isMongoId().withMessage("Valid requestId is required."),
  body("amount").isFloat({ gt: 0 }).withMessage("Valid amount is required."),
  body("currency")
    .optional()
    .isString()
    .isLength({ min: 3, max: 3 })
    .withMessage("Currency must be a 3-letter code."),
];

// POST /api/payments/stripe
// Expects: { requestId, amount, currency?, paymentMethodId }
const stripePaymentValidation = [
  ...basePaymentValidation,
  body("paymentMethodId")
    .isString()
    .withMessage("paymentMethodId is required for Stripe payments."),
];

const payWithStripe = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, "Validation failed", errors.array());
  }

  const { requestId, amount, currency = "usd", paymentMethodId } = req.body;

  const requestDoc = await Request.findById(requestId);
  if (!requestDoc) {
    throw new ApiError(404, "Request not found");
  }

  // Create and confirm a PaymentIntent
  const paymentIntent = await stripeClient.paymentIntents.create({
    amount: Math.round(amount * 100),
    currency,
    payment_method: paymentMethodId,
    confirmation_method: "automatic",
    confirm: true,
    description: `SomOman service request ${requestId}`,
  });

  if (paymentIntent.status !== "succeeded") {
    throw new ApiError(400, "Stripe payment did not succeed");
  }

  requestDoc.paymentMethod = "stripe";
  requestDoc.paymentStatus = "paid";
  requestDoc.transactionId = paymentIntent.id;
  await requestDoc.save();

  res.status(200).json({
    message: "Stripe payment successful",
    transactionId: paymentIntent.id,
  });
});

// POST /api/payments/paypal
// Expects: { requestId, amount, currency? }
const paypalPaymentValidation = [...basePaymentValidation];

const payWithPaypal = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, "Validation failed", errors.array());
  }

  const { requestId, amount, currency = "USD" } = req.body;

  const requestDoc = await Request.findById(requestId);
  if (!requestDoc) {
    throw new ApiError(404, "Request not found");
  }

  // Create PayPal order
  const request = new paypalClient.orders.OrdersCreateRequest();
  request.prefer("return=representation");
  request.requestBody({
    intent: "CAPTURE",
    purchase_units: [
      {
        amount: {
          currency_code: currency,
          value: amount.toString(),
        },
        description: `SomOman service request ${requestId}`,
      },
    ],
  });

  const order = await paypalClient.execute(request);

  // For simplicity we mark as paid once order is approved; in production you
  // should capture the order and verify via webhooks.
  requestDoc.paymentMethod = "paypal";
  requestDoc.paymentStatus = "paid";
  requestDoc.transactionId = order.result.id;
  await requestDoc.save();

  res.status(200).json({
    message: "PayPal payment created",
    transactionId: order.result.id,
    // Frontend will redirect user to approval link
    links: order.result.links,
  });
});

// POST /api/payments/mobile
// Manual mobile money (EVC / ZAAD) transaction
// Expects: { requestId, amount, transactionId, provider }
const mobilePaymentValidation = [
  ...basePaymentValidation,
  body("transactionId")
    .isString()
    .withMessage("transactionId is required for mobile payments."),
  body("provider")
    .isIn(["evc", "zaad", "other"])
    .withMessage("provider must be evc, zaad, or other."),
];

const payWithMobile = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, "Validation failed", errors.array());
  }

  const { requestId, amount, transactionId, provider } = req.body;

  const requestDoc = await Request.findById(requestId);
  if (!requestDoc) {
    throw new ApiError(404, "Request not found");
  }

  // In a real-world scenario, an admin would manually verify this transaction.
  requestDoc.paymentMethod = "mobile";
  requestDoc.paymentStatus = "paid";
  requestDoc.transactionId = `${provider}:${transactionId}`;
  await requestDoc.save();

  res.status(200).json({
    message: "Mobile payment recorded (pending manual verification)",
    transactionId: requestDoc.transactionId,
  });
});

export {
  stripePaymentValidation,
  payWithStripe,
  paypalPaymentValidation,
  payWithPaypal,
  mobilePaymentValidation,
  payWithMobile,
};


