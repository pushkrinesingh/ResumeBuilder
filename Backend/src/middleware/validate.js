import { body, param, query } from "express-validator";

export const registerValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters"),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format"),
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];

export const loginValidation = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format"),
  body("password").notEmpty().withMessage("Password is required"),
];

export const resumeDataValidation = [
  body("dataSave").notEmpty().withMessage("Resume data is required"),
];

export const idParamValidation = [
  param("id").isMongoId().withMessage("Invalid ID format"),
];

export const emailQueryValidation = [
  query("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format"),
];

export const deleteManyValidation = [
  body("ids")
    .isArray({ min: 1 })
    .withMessage("At least one ID is required"),
  body("ids.*").isMongoId().withMessage("Invalid ID format in list"),
];
