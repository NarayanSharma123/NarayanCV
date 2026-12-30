import Resume from "../models/Resume.js";

// Add Resume
export const addResume = async (req, res) => {
  try {
    const {
      personal,
      summary,
      objective,
      experience,
      education,
      skills,
      projects,
      certificates,
      achievements,
      languages,
      links,
      declaration,
    } = req.body;

    if (!personal?.name?.trim() || !personal?.email?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required.",
      });
    }

    const newResume = new Resume({
      personal,
      summary,
      objective,
      experience,
      education,
      skills,
      projects,
      certificates,
      achievements,
      languages,
      links,
      declaration,
    });

    await newResume.save();

    res.status(201).json({
      success: true,
      message: "Successfully created your resume.",
      resume: newResume,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

// Get Resume
export const getResume = async (req, res) => {
  try {
    const { resumeId } = req.params;

    const resume = await Resume.findById(resumeId);

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Resume fetched successfully.",
      resume,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

// Edit Resume
export const editResume = async (req, res) => {
  try {
    const {
      personal,
      summary,
      objective,
      experience,
      education,
      skills,
      projects,
      certificates,
      achievements,
      languages,
      links,
      declaration,
    } = req.body;

    const { resumeId } = req.params;

    // Find and Update Resume
    const updatedResume = await Resume.findByIdAndUpdate(
      resumeId,
      {
        personal,
        summary,
        objective,
        experience,
        education,
        skills,
        projects,
        certificates,
        achievements,
        languages,
        links,
        declaration,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    // Resume Not Found
    if (!updatedResume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    // Success Response
    return res.status(200).json({
      success: true,
      message: "Resume updated successfully.",
      resume: updatedResume,
    });
  } catch (error) {
    console.error("Edit Resume Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};
