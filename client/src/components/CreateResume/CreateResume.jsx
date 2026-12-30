import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const defaultDeclaration =
  "I hereby declare that all the information provided above is true and correct to the best of my knowledge and belief.";

const initialData = {
  personal: {
    name: "",
    jobTitle: "",
    email: "",
    phone: "",
    address: "",
  },
  summary: "",
  objective: "",
  experience: [
    {
      role: "",
      company: "",
      location: "",
      duration: "",
      description: "",
    },
  ],
  education: [
    {
      degree: "",
      institution: "",
      year: "",
      percentage: "",
    },
  ],
  skills: [""],
  projects: [
    {
      name: "",
      technologies: "",
      description: "",
      link: "",
    },
  ],
  certificates: [
    {
      name: "",
      organization: "",
      year: "",
    },
  ],
  achievements: [""],
  languages: [""],
  links: [
    {
      label: "",
      url: "",
    },
  ],
  declaration: defaultDeclaration,
};

// Merge API data with default structure
const normalizeResumeData = (data = {}) => ({
  ...initialData,
  ...data,

  personal: {
    ...initialData.personal,
    ...(data.personal || {}),
  },

  experience:
    Array.isArray(data.experience) && data.experience.length
      ? data.experience
      : initialData.experience,

  education:
    Array.isArray(data.education) && data.education.length
      ? data.education
      : initialData.education,

  skills: Array.isArray(data.skills) && data.skills.length ? data.skills : [""],

  projects:
    Array.isArray(data.projects) && data.projects.length
      ? data.projects
      : initialData.projects,

  certificates:
    Array.isArray(data.certificates) && data.certificates.length
      ? data.certificates
      : initialData.certificates,

  achievements:
    Array.isArray(data.achievements) && data.achievements.length
      ? data.achievements
      : [""],

  languages:
    Array.isArray(data.languages) && data.languages.length
      ? data.languages
      : [""],

  links:
    Array.isArray(data.links) && data.links.length
      ? data.links
      : initialData.links,

  declaration:
    data.declaration === undefined ? defaultDeclaration : data.declaration,
});

// Input Component
function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <input
        type={type}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || `Enter ${label.toLowerCase()}`}
        required={required}
        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      />
    </div>
  );
}

// TextArea Component
function TextArea({ label, value, onChange, placeholder, rows = 4 }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>

      <textarea
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || `Enter ${label.toLowerCase()}`}
        rows={rows}
        className="w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      />
    </div>
  );
}

// Section Component
function Section({ title, description, children }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>

        {description && (
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        )}
      </div>

      {children}
    </section>
  );
}

// Add Button
function AddButton({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100"
    >
      <span className="text-lg leading-none">+</span>
      {children}
    </button>
  );
}

// Remove Button
function RemoveButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
    >
      Remove
    </button>
  );
}

function CreateResume() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState(() => {
    if (!id) {
      try {
        const savedData = localStorage.getItem("narayan-cv-resume");

        if (savedData) {
          return normalizeResumeData(JSON.parse(savedData));
        }
      } catch (error) {
        console.error("Error loading saved data:", error);
      }
    }

    return normalizeResumeData();
  });

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);
  const [errorMessage, setErrorMessage] = useState("");

  const API_URL = import.meta.env.VITE_BACKEND_URL;

  // Fetch Existing Resume for Editing
  useEffect(() => {
    if (!id) return;

    const fetchResume = async () => {
      try {
        setFetching(true);
        setErrorMessage("");

        const response = await axios.get(`${API_URL}/api/resume/${id}`);

        if (response.data.success && response.data.resume) {
          setFormData(normalizeResumeData(response.data.resume));
        } else {
          setErrorMessage(response.data.message || "Resume not found.");
        }
      } catch (error) {
        console.error("Fetch Resume Error:", error);

        setErrorMessage(
          error.response?.data?.message ||
            "Unable to load resume. Please try again.",
        );
      } finally {
        setFetching(false);
      }
    };

    fetchResume();
  }, [id, API_URL]);

  // Personal Details
  const handlePersonalChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        [field]: value,
      },
    }));
  };

  // Normal Fields
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Dynamic Array Update
  const updateArrayItem = (section, index, field, value) => {
    setFormData((prev) => {
      const updatedArray = [...prev[section]];

      if (typeof updatedArray[index] === "object") {
        updatedArray[index] = {
          ...updatedArray[index],
          [field]: value,
        };
      } else {
        updatedArray[index] = value;
      }

      return {
        ...prev,
        [section]: updatedArray,
      };
    });
  };

  // Add New Item
  const addArrayItem = (section, newItem) => {
    setFormData((prev) => ({
      ...prev,
      [section]: [...prev[section], newItem],
    }));
  };

  // Remove Item
  const removeArrayItem = (section, index) => {
    setFormData((prev) => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index),
    }));
  };

  // Clean Form Data
  const getCleanedData = () => ({
    ...formData,

    personal: {
      ...formData.personal,
      name: formData.personal.name.trim(),
      email: formData.personal.email.trim(),
    },

    skills: formData.skills.filter((skill) => skill.trim() !== ""),

    achievements: formData.achievements.filter((item) => item.trim() !== ""),

    languages: formData.languages.filter((item) => item.trim() !== ""),

    experience: formData.experience.filter(
      (item) =>
        item.role.trim() ||
        item.company.trim() ||
        item.location.trim() ||
        item.duration.trim() ||
        item.description.trim(),
    ),

    education: formData.education.filter(
      (item) =>
        item.degree.trim() ||
        item.institution.trim() ||
        item.year.trim() ||
        item.percentage.trim(),
    ),

    projects: formData.projects.filter(
      (item) =>
        item.name.trim() ||
        item.technologies.trim() ||
        item.description.trim() ||
        item.link.trim(),
    ),

    certificates: formData.certificates.filter(
      (item) =>
        item.name.trim() || item.organization.trim() || item.year.trim(),
    ),

    links: formData.links.filter(
      (item) => item.label.trim() || item.url.trim(),
    ),
  });

  // Submit Form - Create or Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMessage("");

    if (!formData.personal.name.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    if (!formData.personal.email.trim()) {
      setErrorMessage("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const cleanedData = getCleanedData();

      let response;

      if (isEditMode) {
        // UPDATE EXISTING RESUME 
        response = await axios.put( 
          `${API_URL}/api/resume/update/${id}`,
          cleanedData,
        );
      } else {
        // CREATE NEW RESUME
        response = await axios.post(
          `${API_URL}/api/resume/create`,
          cleanedData,
        );
      }

      if (response.data.success) {
        const resumeId = response.data.resume?._id || id;

        if (!resumeId) {
          setErrorMessage("Resume saved, but resume ID was not returned.");
          return;
        }

        // Save Resume ID
        localStorage.setItem("resumeId", resumeId);

        // Save Form Data Locally
        localStorage.setItem("narayan-cv-resume", JSON.stringify(cleanedData));

        // Navigate to Preview
        navigate(`/resume-preview/${resumeId}`);
      } else {
        setErrorMessage(
          response.data.message ||
            (isEditMode
              ? "Unable to update resume."
              : "Unable to create resume."),
        );
      }
    } catch (error) {
      console.error("Save Resume Error:", error);

      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Loading Screen while fetching resume
  if (fetching) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
          <p className="mt-4 text-sm font-semibold text-gray-600">
            Loading your resume...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-bold uppercase tracking-wider text-indigo-600">
            Narayan CV
          </p>

          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            {isEditMode ? "Edit Your Resume" : "Create Your Resume"}
          </h1>

          <p className="mt-2 text-gray-500">
            {isEditMode
              ? "Update your details and save your resume."
              : "Fill in your details to create your professional resume."}
          </p>

          <p className="mt-3 text-sm text-gray-500">
            <span className="font-bold text-red-500">*</span> Required fields
          </p>
        </div>

        {errorMessage && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
            {/* LEFT COLUMN */}
            <div className="space-y-6">
              {/* Personal Details */}
              <Section title="Personal Details">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Input
                    label="Full Name"
                    value={formData.personal.name}
                    onChange={(value) => handlePersonalChange("name", value)}
                    placeholder="Enter your full name"
                    required
                  />

                  <Input
                    label="Job Title"
                    value={formData.personal.jobTitle}
                    onChange={(value) =>
                      handlePersonalChange("jobTitle", value)
                    }
                    placeholder="e.g. Web Developer"
                  />

                  <Input
                    label="Email Address"
                    type="email"
                    value={formData.personal.email}
                    onChange={(value) => handlePersonalChange("email", value)}
                    placeholder="example@gmail.com"
                    required
                  />

                  <Input
                    label="Phone Number"
                    value={formData.personal.phone}
                    onChange={(value) => handlePersonalChange("phone", value)}
                    placeholder="Enter phone number"
                  />

                  <div className="sm:col-span-2">
                    <Input
                      label="Address"
                      value={formData.personal.address}
                      onChange={(value) =>
                        handlePersonalChange("address", value)
                      }
                      placeholder="City, State, Country"
                    />
                  </div>
                </div>
              </Section>

              {/* Professional Summary */}
              <Section
                title="Professional Summary"
                description="Write a short introduction about your professional background."
              >
                <TextArea
                  label="Summary"
                  value={formData.summary}
                  onChange={(value) => handleChange("summary", value)}
                  placeholder="Write your professional summary..."
                  rows={5}
                />
              </Section>

              {/* Career Objective */}
              <Section
                title="Career Objective"
                description="Mention your career goals and what you want to achieve."
              >
                <TextArea
                  label="Objective"
                  value={formData.objective}
                  onChange={(value) => handleChange("objective", value)}
                  placeholder="Write your career objective..."
                  rows={4}
                />
              </Section>

              {/* Work Experience */}
              <Section title="Work Experience">
                <div className="space-y-6">
                  {formData.experience.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-gray-200 bg-gray-50 p-4"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <h3 className="font-semibold text-gray-800">
                          Experience {index + 1}
                        </h3>

                        {formData.experience.length > 1 && (
                          <RemoveButton
                            onClick={() => removeArrayItem("experience", index)}
                          />
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Input
                          label="Job Role"
                          value={item.role}
                          onChange={(value) =>
                            updateArrayItem("experience", index, "role", value)
                          }
                        />

                        <Input
                          label="Company Name"
                          value={item.company}
                          onChange={(value) =>
                            updateArrayItem(
                              "experience",
                              index,
                              "company",
                              value,
                            )
                          }
                        />

                        <Input
                          label="Location"
                          value={item.location}
                          onChange={(value) =>
                            updateArrayItem(
                              "experience",
                              index,
                              "location",
                              value,
                            )
                          }
                        />

                        <Input
                          label="Duration"
                          value={item.duration}
                          onChange={(value) =>
                            updateArrayItem(
                              "experience",
                              index,
                              "duration",
                              value,
                            )
                          }
                          placeholder="e.g. Jan 2023 - Dec 2024"
                        />

                        <div className="sm:col-span-2">
                          <TextArea
                            label="Job Description"
                            value={item.description}
                            onChange={(value) =>
                              updateArrayItem(
                                "experience",
                                index,
                                "description",
                                value,
                              )
                            }
                            rows={3}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <AddButton
                  onClick={() =>
                    addArrayItem("experience", {
                      role: "",
                      company: "",
                      location: "",
                      duration: "",
                      description: "",
                    })
                  }
                >
                  Add Experience
                </AddButton>
              </Section>

              {/* Education */}
              <Section title="Education">
                <div className="space-y-6">
                  {formData.education.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-gray-200 bg-gray-50 p-4"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <h3 className="font-semibold text-gray-800">
                          Education {index + 1}
                        </h3>

                        {formData.education.length > 1 && (
                          <RemoveButton
                            onClick={() => removeArrayItem("education", index)}
                          />
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Input
                          label="Degree / Course"
                          value={item.degree}
                          onChange={(value) =>
                            updateArrayItem("education", index, "degree", value)
                          }
                        />

                        <Input
                          label="Institution Name"
                          value={item.institution}
                          onChange={(value) =>
                            updateArrayItem(
                              "education",
                              index,
                              "institution",
                              value,
                            )
                          }
                        />

                        <Input
                          label="Passing Year"
                          value={item.year}
                          onChange={(value) =>
                            updateArrayItem("education", index, "year", value)
                          }
                          placeholder="e.g. 2025"
                        />

                        <Input
                          label="Percentage / CGPA"
                          value={item.percentage}
                          onChange={(value) =>
                            updateArrayItem(
                              "education",
                              index,
                              "percentage",
                              value,
                            )
                          }
                          placeholder="e.g. 85% / 8.5 CGPA"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <AddButton
                  onClick={() =>
                    addArrayItem("education", {
                      degree: "",
                      institution: "",
                      year: "",
                      percentage: "",
                    })
                  }
                >
                  Add Education
                </AddButton>
              </Section>

              {/* Skills */}
              <Section title="Skills" description="Add your skills one by one.">
                <div className="space-y-4">
                  {formData.skills.map((skill, index) => (
                    <div key={index} className="flex items-end gap-3">
                      <div className="flex-1">
                        <Input
                          label={`Skill ${index + 1}`}
                          value={skill}
                          onChange={(value) =>
                            updateArrayItem("skills", index, null, value)
                          }
                          placeholder="e.g. React.js"
                        />
                      </div>

                      {formData.skills.length > 1 && (
                        <div className="pb-0.5">
                          <RemoveButton
                            onClick={() => removeArrayItem("skills", index)}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <AddButton onClick={() => addArrayItem("skills", "")}>
                  Add Skill
                </AddButton>
              </Section>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-6">
              {/* Projects */}
              <Section title="Projects">
                <div className="space-y-6">
                  {formData.projects.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-gray-200 bg-gray-50 p-4"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <h3 className="font-semibold text-gray-800">
                          Project {index + 1}
                        </h3>

                        {formData.projects.length > 1 && (
                          <RemoveButton
                            onClick={() => removeArrayItem("projects", index)}
                          />
                        )}
                      </div>

                      <div className="space-y-4">
                        <Input
                          label="Project Name"
                          value={item.name}
                          onChange={(value) =>
                            updateArrayItem("projects", index, "name", value)
                          }
                        />

                        <Input
                          label="Technologies Used"
                          value={item.technologies}
                          onChange={(value) =>
                            updateArrayItem(
                              "projects",
                              index,
                              "technologies",
                              value,
                            )
                          }
                          placeholder="e.g. React, Node.js, MongoDB"
                        />

                        <TextArea
                          label="Project Description"
                          value={item.description}
                          onChange={(value) =>
                            updateArrayItem(
                              "projects",
                              index,
                              "description",
                              value,
                            )
                          }
                          rows={3}
                        />

                        <Input
                          label="Project URL"
                          value={item.link}
                          onChange={(value) =>
                            updateArrayItem("projects", index, "link", value)
                          }
                          placeholder="https://example.com"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <AddButton
                  onClick={() =>
                    addArrayItem("projects", {
                      name: "",
                      technologies: "",
                      description: "",
                      link: "",
                    })
                  }
                >
                  Add Project
                </AddButton>
              </Section>

              {/* Certifications */}
              <Section title="Certifications">
                <div className="space-y-6">
                  {formData.certificates.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-gray-200 bg-gray-50 p-4"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <h3 className="font-semibold text-gray-800">
                          Certification {index + 1}
                        </h3>

                        {formData.certificates.length > 1 && (
                          <RemoveButton
                            onClick={() =>
                              removeArrayItem("certificates", index)
                            }
                          />
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Input
                          label="Certificate Name"
                          value={item.name}
                          onChange={(value) =>
                            updateArrayItem(
                              "certificates",
                              index,
                              "name",
                              value,
                            )
                          }
                        />

                        <Input
                          label="Issuing Organization"
                          value={item.organization}
                          onChange={(value) =>
                            updateArrayItem(
                              "certificates",
                              index,
                              "organization",
                              value,
                            )
                          }
                        />

                        <Input
                          label="Year"
                          value={item.year}
                          onChange={(value) =>
                            updateArrayItem(
                              "certificates",
                              index,
                              "year",
                              value,
                            )
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <AddButton
                  onClick={() =>
                    addArrayItem("certificates", {
                      name: "",
                      organization: "",
                      year: "",
                    })
                  }
                >
                  Add Certification
                </AddButton>
              </Section>

              {/* Achievements */}
              <Section title="Achievements">
                <div className="space-y-4">
                  {formData.achievements.map((item, index) => (
                    <div key={index} className="flex items-end gap-3">
                      <div className="flex-1">
                        <TextArea
                          label={`Achievement ${index + 1}`}
                          value={item}
                          onChange={(value) =>
                            updateArrayItem("achievements", index, null, value)
                          }
                          placeholder="Describe your achievement..."
                          rows={2}
                        />
                      </div>

                      {formData.achievements.length > 1 && (
                        <div className="pb-0.5">
                          <RemoveButton
                            onClick={() =>
                              removeArrayItem("achievements", index)
                            }
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <AddButton onClick={() => addArrayItem("achievements", "")}>
                  Add Achievement
                </AddButton>
              </Section>

              {/* Languages */}
              <Section title="Languages">
                <div className="space-y-4">
                  {formData.languages.map((item, index) => (
                    <div key={index} className="flex items-end gap-3">
                      <div className="flex-1">
                        <Input
                          label={`Language ${index + 1}`}
                          value={item}
                          onChange={(value) =>
                            updateArrayItem("languages", index, null, value)
                          }
                          placeholder="e.g. Hindi"
                        />
                      </div>

                      {formData.languages.length > 1 && (
                        <div className="pb-0.5">
                          <RemoveButton
                            onClick={() => removeArrayItem("languages", index)}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <AddButton onClick={() => addArrayItem("languages", "")}>
                  Add Language
                </AddButton>
              </Section>

              {/* Links */}
              <Section
                title="Links"
                description="Add LinkedIn, GitHub, portfolio or other profile links."
              >
                <div className="space-y-6">
                  {formData.links.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-gray-200 bg-gray-50 p-4"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <h3 className="font-semibold text-gray-800">
                          Link {index + 1}
                        </h3>

                        {formData.links.length > 1 && (
                          <RemoveButton
                            onClick={() => removeArrayItem("links", index)}
                          />
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Input
                          label="Link Name"
                          value={item.label}
                          onChange={(value) =>
                            updateArrayItem("links", index, "label", value)
                          }
                          placeholder="e.g. LinkedIn"
                        />

                        <Input
                          label="URL"
                          value={item.url}
                          onChange={(value) =>
                            updateArrayItem("links", index, "url", value)
                          }
                          placeholder="https://example.com"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <AddButton
                  onClick={() =>
                    addArrayItem("links", {
                      label: "",
                      url: "",
                    })
                  }
                >
                  Add Link
                </AddButton>
              </Section>

              {/* Declaration */}
              <Section
                title="Declaration"
                description="You can edit the default declaration or remove it if you don't need it."
              >
                <TextArea
                  label="Declaration Statement"
                  value={formData.declaration}
                  onChange={(value) => handleChange("declaration", value)}
                  placeholder="Enter your declaration..."
                  rows={4}
                />
              </Section>
            </div>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
              {errorMessage}
            </div>
          )}

          {/* Submit Button */}
          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer rounded-lg bg-indigo-600 px-8 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {loading
                ? isEditMode
                  ? "Updating Resume..."
                  : "Creating Resume..."
                : isEditMode
                  ? "Update Resume →"
                  : "Create Resume →"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateResume;
