import jwt from "jsonwebtoken";
import config from "../config/env.js";

/**
 * JWT Authentication Middleware
 * Verifies the token from cookies or Authorization header.
 * Attaches decoded user info to req.user on success.
 */
const authMiddleware = (req, res, next) => {
  const token =
    req.cookies?.token ||
    req.headers.authorization?.replace("Bearer ", "");

  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ success: false, message: "Token expired. Please login again." });
    }
    return res
      .status(403)
      .json({ success: false, message: "Invalid token." });
  }
};

export default authMiddleware;
