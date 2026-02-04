import { Router } from "express";
import { authGuard } from "../middleware/authMiddleware.js";
import {
  loginValidation,
  login,
  getAllRequests,
  getRequestById,
  updateRequestStatus,
  getStats,
} from "../controllers/adminController.js";

const router = Router();

// Admin authentication
router.post("/login", loginValidation, login);

// Protected routes
router.get("/requests", authGuard, getAllRequests);
router.get("/requests/:id", authGuard, getRequestById);
router.patch("/requests/:id/status", authGuard, updateRequestStatus);
router.get("/stats", authGuard, getStats);

export default router;


