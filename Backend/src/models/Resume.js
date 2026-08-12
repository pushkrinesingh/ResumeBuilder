import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    details: {
      email: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
      },
      image: {
        type: String,
      },
      name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
      },
      role: {
        type: String,
        required: [true, "Role is required"],
        trim: true,
      },
      totalExp: {
        type: String,
        required: [true, "Total experience is required"],
      },
    },

    AboutMe: {
      message: {
        type: String,
        required: [true, "About me message is required"],
      },
      pointers: {
        type: [String],
        default: [],
      },
    },

    SkillsProficiencies: {
      type: Array,
      required: [true, "At least one skill is required"],
    },

    workExperience: [
      {
        clientDescription: {
          type: String,
          required: [true, "Client description is required"],
        },
        country: {
          type: String,
          required: [true, "Country is required"],
        },
        projectName: {
          type: String,
          required: [true, "Project name is required"],
        },
        roleWork: {
          type: String,
          required: [true, "Role is required"],
        },
        startDate: {
          type: String,
          required: [true, "Start date is required"],
        },
        endDate: {
          type: String,
          required: [true, "End date is required"],
        },
        businessSolution: {
          type: String,
          required: [true, "Business solution is required"],
        },
        technologyStack: {
          type: [String],
          required: [true, "Technology stack is required"],
        },
        projectResponsibility: {
          type: [String],
          required: [true, "Project responsibility is required"],
        },
      },
    ],
  },
  { timestamps: true }
);

const Resume = mongoose.model("enquiry", resumeSchema);

export default Resume;
