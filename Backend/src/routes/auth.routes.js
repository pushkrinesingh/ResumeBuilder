import { Router } from "express";
import { register, login, logout } from "../controllers/auth.controller.js";
import {
  registerValidation,
  loginValidation,
} from "../middleware/validate.js";
import { handleValidationErrors } from "../middleware/errorHandler.js";
import rateLimit from "express-rate-limit";

const router = Router();

// Rate limiter for auth routes — prevent brute force attacks
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // 20 attempts per window
  message: {
    success: false,
    message: "Too many attempts. Please try again after 15 minutes.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post(
  "/register",
  authLimiter,
  registerValidation,
  handleValidationErrors,
  register
);

router.post(
  "/login",
  authLimiter,
  loginValidation,
  handleValidationErrors,
  login
);

router.post("/logout", logout);

export default router;
