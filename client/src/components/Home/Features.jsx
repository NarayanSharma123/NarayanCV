import React from "react";

const features = [
  {
    icon: "📄",
    title: "Professional Resume",
    description:
      "Create clean and professional resumes that highlight your skills and experience.",
  },
  {
    icon: "⚡",
    title: "Quick & Easy",
    description:
      "Enter your information and generate your resume without wasting time.",
  },
  {
    icon: "🎯",
    title: "ATS-Friendly Format",
    description:
      "Use a structured resume format designed to be easy for applicant tracking systems to read.",
  },
  {
    icon: "⬇️",
    title: "PDF Download",
    description:
      "Download your completed resume in PDF format whenever you need it.",
  },
  {
    icon: "🖨️",
    title: "Print Ready",
    description: "Get a properly formatted resume that is ready for printing.",
  },
  {
    icon: "👤",
    title: "No Profile Picture",
    description:
      "Create a professional resume without needing to upload a profile picture.",
  },
];

const Features = () => {
  return (
    <section id="features" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            Features
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Everything You Need to Build Your Resume
          </h2>
          <p className="mt-4 leading-7 text-gray-500">
            Simple tools and useful features to help you create a resume that
            presents your professional journey.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-50"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-50 text-2xl transition group-hover:bg-indigo-100">
                {feature.icon}
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900">
                {feature.title}
              </h3>
              <p className="mt-3 leading-7 text-gray-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
