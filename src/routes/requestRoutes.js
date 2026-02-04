import { Router } from "express";
import { uploadSingleDocument } from "../middleware/uploadMiddleware.js";
import {
  createRequestValidation,
  createRequest,
} from "../controllers/requestController.js";

const router = Router();

// POST /api/requests
router.post("/", uploadSingleDocument, createRequestValidation, createRequest);

export default router;


