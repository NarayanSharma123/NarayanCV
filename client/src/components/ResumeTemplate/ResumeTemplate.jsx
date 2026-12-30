import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import html2pdf from "html2pdf.js";

const hasText = (value) => typeof value === "string" && value.trim().length > 0;

const Section = ({ title, children }) => {
  if (!children) return null;

  return (
    <section className="mb-6">
      <h2 className="mb-3 border-b border-gray-400 pb-1.5 text-base font-bold uppercase tracking-wider text-gray-900">
        {title}
      </h2>
      {children}
    </section>
  );
};

const ResumeTemplate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const resumeRef = useRef(null);

  const data = resumeData;

  // Fetch Resume From Backend
  useEffect(() => {
    const getResume = async () => {
      try {
        setLoading(true);
        setErrorMessage("");

        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/resume/${id}`,
        );

        if (response.data.success && response.data.resume) {
          setResumeData(response.data.resume);
        } else {
          setErrorMessage(response.data.message || "Unable to fetch resume.");
        }
      } catch (error) {
        console.error("Get Resume Error:", error);

        setErrorMessage(
          error.response?.data?.message ||
            error.message ||
            "Something went wrong.",
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      getResume();
    } else {
      setErrorMessage("Resume ID is missing.");
      setLoading(false);
    }
  }, [id]);

  // Edit Resume
  const handleEdit = () => {
    navigate(`/edit-resume/${id}`);
  };

  // Download PDF
  const handleDownload = async () => {
    if (!resumeRef.current || !data) return;

    const options = {
      margin: [10, 10, 10, 10],
      filename: `${data.personal?.name || "Resume"}.pdf`,
      image: {
        type: "jpeg",
        quality: 0.98,
      },
      html2canvas: {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      },
      jsPDF: {
        unit: "mm",
        format: "a4",
        orientation: "portrait",
      },
      pagebreak: {
        mode: ["css", "legacy"],
      },
    };

    await html2pdf().set(options).from(resumeRef.current).save();
  };

  // Print Resume
  const handlePrint = () => {
    if (!resumeRef.current || !data) return;

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to print your resume.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${data.personal?.name || "Resume"}</title>

          <style>
            * {
              box-sizing: border-box;
            }

            body {
              margin: 0;
              padding: 12mm;
              color: #1f2937;
              background: #ffffff;
              font-family: Arial, Helvetica, sans-serif;
            }

            .resume-print {
              width: 100%;
              max-width: 850px;
              margin: auto;
            }

            section {
              page-break-inside: auto;
            }

            .resume-entry {
              break-inside: avoid;
              page-break-inside: avoid;
            }

            a {
              color: #1f2937;
              text-decoration: none;
              overflow-wrap: anywhere;
            }

            @page {
              size: A4;
              margin: 12mm;
            }
          </style>
        </head>

        <body>
          <div class="resume-print">
            ${resumeRef.current.innerHTML}
          </div>

          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
                window.close();
              }, 500);
            };
          </script>
        </body>
      </html>
    `);

    printWindow.document.close();
  };

  // Loading State
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />

          <p className="font-semibold text-gray-700">Loading your resume...</p>
        </div>
      </div>
    );
  }

  // Error State
  if (errorMessage || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
        <div className="w-full max-w-md rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">Resume Not Found</h2>

          <p className="mt-3 text-sm text-red-600">
            {errorMessage || "Unable to load your resume."}
          </p>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-6 cursor-pointer rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  // Safe Arrays
  const experience = (data.experience || []).filter(
    (item) => item && Object.values(item).some(hasText),
  );

  const education = (data.education || []).filter(
    (item) => item && Object.values(item).some(hasText),
  );

  const projects = (data.projects || []).filter(
    (item) => item && Object.values(item).some(hasText),
  );

  const certificates = (data.certificates || []).filter(
    (item) => item && Object.values(item).some(hasText),
  );

  const skills = (data.skills || []).filter(hasText);
  const achievements = (data.achievements || []).filter(hasText);
  const languages = (data.languages || []).filter(hasText);

  const links = (data.links || []).filter(
    (item) => hasText(item.label) || hasText(item.url),
  );

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mx-auto mb-8 flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Resume Preview</h1>

          <p className="mt-1 text-sm text-gray-500">
            Your professional resume is ready.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {/* Edit Button */}
          <button
            type="button"
            onClick={handleEdit}
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-5 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100"
          >
            <span>✎</span>
            Edit Resume
          </button>

          {/* Print Button */}
          <button
            type="button"
            onClick={handlePrint}
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            <span>🖨</span>
            Print Resume
          </button>

          {/* Download Button */}
          <button
            type="button"
            onClick={handleDownload}
            className="flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            <span>↓</span>
            Download PDF
          </button>
        </div>
      </div>

      {/* Resume */}
      <div className="mx-auto max-w-5xl">
        <article
          ref={resumeRef}
          className="bg-white px-7 py-10 text-gray-800 shadow-lg sm:px-12 sm:py-12"
          style={{
            fontFamily: "Arial, Helvetica, sans-serif",
          }}
        >
          {/* Personal Information */}
          <header className="mb-8 border-b-2 border-gray-900 pb-6 text-center">
            {hasText(data.personal?.name) && (
              <h1 className="break-words text-3xl font-bold uppercase tracking-wide text-gray-900 sm:text-4xl">
                {data.personal.name}
              </h1>
            )}

            {hasText(data.personal?.jobTitle) && (
              <p className="mt-2 text-lg font-semibold text-gray-700">
                {data.personal.jobTitle}
              </p>
            )}

            <div className="mt-4 flex flex-wrap justify-center gap-x-3 gap-y-2 text-sm text-gray-600">
              {hasText(data.personal?.email) && (
                <span>{data.personal.email}</span>
              )}

              {hasText(data.personal?.phone) && (
                <span>{data.personal.phone}</span>
              )}

              {hasText(data.personal?.address) && (
                <span>{data.personal.address}</span>
              )}
            </div>
          </header>

          {/* Professional Summary */}
          {hasText(data.summary) && (
            <Section title="Professional Summary">
              <p className="whitespace-pre-line text-sm leading-7">
                {data.summary}
              </p>
            </Section>
          )}

          {/* Career Objective */}
          {hasText(data.objective) && (
            <Section title="Career Objective">
              <p className="whitespace-pre-line text-sm leading-7">
                {data.objective}
              </p>
            </Section>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <Section title="Work Experience">
              {experience.map((item, index) => (
                <div key={index} className="resume-entry mb-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    {hasText(item.role) && (
                      <h3 className="font-bold text-gray-900">{item.role}</h3>
                    )}

                    {hasText(item.duration) && (
                      <span className="text-sm text-gray-600">
                        {item.duration}
                      </span>
                    )}
                  </div>

                  {(hasText(item.company) || hasText(item.location)) && (
                    <p className="mt-1 text-sm font-medium text-gray-700">
                      {item.company}
                      {hasText(item.location) && ` | ${item.location}`}
                    </p>
                  )}

                  {hasText(item.description) && (
                    <p className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-700">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </Section>
          )}

          {/* Education */}
          {education.length > 0 && (
            <Section title="Education">
              {education.map((item, index) => (
                <div key={index} className="resume-entry mb-4">
                  <div className="flex flex-wrap justify-between gap-2">
                    {hasText(item.degree) && (
                      <h3 className="font-bold text-gray-900">{item.degree}</h3>
                    )}

                    {hasText(item.year) && (
                      <span className="text-sm text-gray-600">{item.year}</span>
                    )}
                  </div>

                  {hasText(item.institution) && (
                    <p className="mt-1 text-sm text-gray-700">
                      {item.institution}
                    </p>
                  )}

                  {hasText(item.percentage) && (
                    <p className="mt-1 text-sm text-gray-700">
                      Percentage / CGPA: {item.percentage}
                    </p>
                  )}
                </div>
              ))}
            </Section>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <Section title="Skills">
              <p className="text-sm leading-7 text-gray-700">
                {skills.join(" • ")}
              </p>
            </Section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <Section title="Projects">
              {projects.map((item, index) => (
                <div key={index} className="resume-entry mb-5">
                  {hasText(item.name) && (
                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                  )}

                  {hasText(item.technologies) && (
                    <p className="mt-1 text-sm text-gray-700">
                      Technologies: {item.technologies}
                    </p>
                  )}

                  {hasText(item.description) && (
                    <p className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-700">
                      {item.description}
                    </p>
                  )}

                  {hasText(item.link) && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block break-all text-sm text-blue-500 hover:underline"
                    >
                      {item.link}
                    </a>
                  )}
                </div>
              ))}
            </Section>
          )}

          {/* Certifications */}
          {certificates.length > 0 && (
            <Section title="Certifications">
              {certificates.map((item, index) => (
                <div key={index} className="resume-entry mb-3">
                  {hasText(item.name) && (
                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                  )}

                  {(hasText(item.organization) || hasText(item.year)) && (
                    <p className="mt-1 text-sm text-gray-700">
                      {[item.organization, item.year]
                        .filter(hasText)
                        .join(" | ")}
                    </p>
                  )}
                </div>
              ))}
            </Section>
          )}

          {/* Achievements */}
          {achievements.length > 0 && (
            <Section title="Achievements">
              <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
                {achievements.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </Section>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <Section title="Languages">
              <p className="text-sm leading-7 text-gray-700">
                {languages.join(" • ")}
              </p>
            </Section>
          )}

          {/* Links */}
          {links.length > 0 && (
            <Section title="Links">
              {links.map((item, index) => (
                <p key={index} className="mb-2 break-all text-sm">
                  {hasText(item.label) && <strong>{item.label}: </strong>}

                  {hasText(item.url) && <a href={item.url}>{item.url}</a>}
                </p>
              ))}
            </Section>
          )}

          {/* Declaration */}
          {hasText(data.declaration) && (
            <Section title="Declaration">
              <p className="whitespace-pre-line text-sm leading-7 text-gray-700">
                {data.declaration}
              </p>
            </Section>
          )}
        </article>
      </div>
    </main>
  );
};

export default ResumeTemplate;
