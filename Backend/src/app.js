import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import config from "./config/env.js";
import authRoutes from "./routes/auth.routes.js";
import resumeRoutes from "./routes/resume.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// --------------- Core Middleware ---------------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin: config.frontendUrl,
    credentials: true,
  })
);

// --------------- Static Files ---------------
app.use(
  "/resumeBuilder",
  express.static(path.join(__dirname, "../resumeBuilder"))
);

// --------------- API Routes ---------------
app.get("/health", (req, res) => {
  res.status(200).json({ success: true, message: "Server is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/resumes", resumeRoutes);

// --------------- Legacy Routes (backward compatibility) ---------------
// These map old frontend URLs to the new API structure.
// Remove these once the frontend is fully migrated.
import { register, login, logout } from "./controllers/auth.controller.js";
import {
  getAllResumes,
  createResume,
  getUserResumes,
  getResumeById,
  updateResume,
  deleteResume,
  deleteManyResumes,
} from "./controllers/resume.controller.js";
import upload from "./middleware/upload.js";

app.get("/", getAllResumes);
app.post("/send", upload.single("image"), createResume);
app.post("/register", register);
app.post("/login", login);
app.post("/logout", logout);
app.get("/userData", getUserResumes);
app.get("/getById/:id", getResumeById);
app.put("/update/:id", upload.single("image"), updateResume);
app.delete("/delete/:id", deleteResume);
app.delete("/deleteMany", deleteManyResumes);

// --------------- Error Handler (must be last) ---------------
app.use(errorHandler);

export default app;
