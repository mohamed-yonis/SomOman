import { Router } from "express";
import {
  stripePaymentValidation,
  payWithStripe,
  paypalPaymentValidation,
  payWithPaypal,
  mobilePaymentValidation,
  payWithMobile,
} from "../controllers/paymentController.js";

const router = Router();

// Stripe payments
router.post("/stripe", stripePaymentValidation, payWithStripe);

// PayPal payments
router.post("/paypal", paypalPaymentValidation, payWithPaypal);

// Mobile money payments (EVC / ZAAD)
router.post("/mobile", mobilePaymentValidation, payWithMobile);

export default router;


