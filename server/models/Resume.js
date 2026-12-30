import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    personal: {
      name: {
        type: String,
        required: true,
        trim: true,
      },
      jobTitle: {
        type: String,
        default: "",
        trim: true,
      },
      email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
      },
      phone: {
        type: String,
        default: "",
        trim: true,
      },
      address: {
        type: String,
        default: "",
        trim: true,
      },
    },

    summary: {
      type: String,
      default: "",
      trim: true,
    },

    objective: {
      type: String,
      default: "",
      trim: true,
    },

    experience: [
      {
        role: { type: String, default: "", trim: true },
        company: { type: String, default: "", trim: true },
        location: { type: String, default: "", trim: true },
        duration: { type: String, default: "", trim: true },
        description: { type: String, default: "", trim: true },
      },
    ],

    education: [
      {
        degree: { type: String, default: "", trim: true },
        institution: { type: String, default: "", trim: true },
        year: { type: String, default: "", trim: true },
        percentage: { type: String, default: "", trim: true },
      },
    ],

    skills: {
      type: [String],
      default: [],
    },

    projects: [
      {
        name: { type: String, default: "", trim: true },
        technologies: { type: String, default: "", trim: true },
        description: { type: String, default: "", trim: true },
        link: { type: String, default: "", trim: true },
      },
    ],

    certificates: [
      {
        name: { type: String, default: "", trim: true },
        organization: { type: String, default: "", trim: true },
        year: { type: String, default: "", trim: true },
      },
    ],

    achievements: {
      type: [String],
      default: [],
    },

    languages: {
      type: [String],
      default: [],
    },

    links: [
      {
        label: { type: String, default: "", trim: true },
        url: { type: String, default: "", trim: true },
      },
    ],

    declaration: {
      type: String,
      default:
        "I hereby declare that all the information provided above is true and correct to the best of my knowledge and belief.",
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;
