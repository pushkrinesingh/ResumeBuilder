import Resume from "../models/Resume.js";
import User from "../models/User.js";

/**
 * Get all resumes (admin/debug endpoint).
 * GET /api/resumes
 */
export const getAllResumes = async (req, res, next) => {
  try {
    const data = await Resume.find();
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new resume.
 * POST /api/resumes
 */
export const createResume = async (req, res, next) => {
  try {
    const { dataSave } = req.body;
    if (!dataSave) {
      return res
        .status(400)
        .json({ success: false, message: "No resume data provided" });
    }

    const parseData =
      typeof dataSave === "string" ? JSON.parse(dataSave) : dataSave;
    const { email, name, role, totalExp } = parseData.details || {};
    const { message, pointers } = parseData.AboutMe || {};
    const skillProficiencies = parseData.SkillsProficiencies || [];
    const workExperience = parseData.workExperience || [];
    const image = req.file ? req.file.path : parseData.details?.image || "";

    const resume = new Resume({
      details: {
        email: email ? email.trim().toLowerCase() : "",
        name,
        role,
        totalExp,
        image,
      },
      AboutMe: { message, pointers },
      SkillsProficiencies: skillProficiencies,
      workExperience,
    });

    await resume.save();

    res.status(201).json({
      success: true,
      message: "Resume created successfully",
      dataToSave: resume,
      data: resume,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get user data and their resume profiles.
 * GET /api/resumes/user?email=...
 */
export const getUserResumes = async (req, res, next) => {
  const { email } = req.query;

  try {
    if (!email) {
      return res
        .status(400)
        .json({ success: false, message: "Email query param is required" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select("-password");
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    const resumeProfiles = await Resume.find({
      "details.email": normalizedEmail,
    });

    res.status(200).json({
      success: true,
      user,
      resumeProfiles: resumeProfiles || [],
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get a resume by ID.
 * GET /api/resumes/:id
 */
export const getResumeById = async (req, res, next) => {
  try {
    const resumeData = await Resume.findById(req.params.id);
    if (!resumeData) {
      return res
        .status(404)
        .json({ success: false, message: "Resume not found" });
    }

    res.status(200).json({ success: true, resumeData });
  } catch (error) {
    next(error);
  }
};

/**
 * Update a resume by ID.
 * PUT /api/resumes/:id
 */
export const updateResume = async (req, res, next) => {
  try {
    const { dataSave } = req.body;
    if (!dataSave) {
      return res
        .status(400)
        .json({ success: false, message: "No update data provided" });
    }

    const parseData =
      typeof dataSave === "string" ? JSON.parse(dataSave) : dataSave;

    // If new image file uploaded, attach new path
    if (req.file) {
      if (!parseData.details) parseData.details = {};
      parseData.details.image = req.file.path;
    }

    if (parseData.details?.email) {
      parseData.details.email = parseData.details.email.trim().toLowerCase();
    }

    const updatedData = await Resume.findByIdAndUpdate(
      req.params.id,
      parseData,
      { new: true, runValidators: true }
    );

    if (!updatedData) {
      return res
        .status(404)
        .json({ success: false, message: "Resume not found" });
    }

    res.status(200).json({
      success: true,
      message: "Data updated successfully",
      updatedData,
      data: updatedData,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a single resume by ID.
 * DELETE /api/resumes/:id
 */
export const deleteResume = async (req, res, next) => {
  try {
    const result = await Resume.findByIdAndDelete(req.params.id);
    if (!result) {
      return res
        .status(404)
        .json({ success: false, message: "Resume not found" });
    }

    res.status(200).json({
      success: true,
      message: "Successfully deleted",
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete multiple resumes by ID array.
 * DELETE /api/resumes
 */
export const deleteManyResumes = async (req, res, next) => {
  try {
    const { ids } = req.body;
    const result = await Resume.deleteMany({ _id: { $in: ids } });

    res.status(200).json({
      success: true,
      message: "Successfully deleted",
      result,
    });
  } catch (error) {
    next(error);
  }
};
