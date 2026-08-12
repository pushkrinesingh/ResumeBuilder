import { Router } from "express";
import {
  getAllResumes,
  createResume,
  getUserResumes,
  getResumeById,
  updateResume,
  deleteResume,
  deleteManyResumes,
} from "../controllers/resume.controller.js";
import authMiddleware from "../middleware/auth.js";
import upload from "../middleware/upload.js";
import {
  idParamValidation,
  emailQueryValidation,
  deleteManyValidation,
} from "../middleware/validate.js";
import { handleValidationErrors } from "../middleware/errorHandler.js";

const router = Router();

// All resume routes require authentication
router.use(authMiddleware);

// GET all resumes
router.get("/", getAllResumes);

// POST create resume
router.post("/", upload.single("image"), createResume);

// GET user's resumes by email
router.get(
  "/user",
  emailQueryValidation,
  handleValidationErrors,
  getUserResumes
);

// GET single resume by ID
router.get(
  "/:id",
  idParamValidation,
  handleValidationErrors,
  getResumeById
);

// PUT update resume by ID
router.put(
  "/:id",
  idParamValidation,
  handleValidationErrors,
  upload.single("image"),
  updateResume
);

// DELETE single resume by ID
router.delete(
  "/:id",
  idParamValidation,
  handleValidationErrors,
  deleteResume
);

// DELETE multiple resumes
router.delete(
  "/",
  deleteManyValidation,
  handleValidationErrors,
  deleteManyResumes
);

export default router;
