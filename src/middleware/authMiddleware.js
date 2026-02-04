import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError.js";
import Admin from "../models/Admin.js";

const authGuard = async (req, _res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(401, "Authentication token missing");
    }

    const token = authHeader.split(" ")[1];
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is not configured");
    }

    const decoded = jwt.verify(token, secret);
    const admin = await Admin.findById(decoded.id).select("-password");

    if (!admin) {
      throw new ApiError(401, "Admin not found or token invalid");
    }

    req.admin = admin;
    next();
  } catch (err) {
    if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
      next(new ApiError(401, "Invalid or expired token"));
    } else {
      next(err);
    }
  }
};

export { authGuard };
