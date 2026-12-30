import React from "react";

const steps = [
  {
    number: "01",
    icon: "✍️",
    title: "Enter Your Details",
    description:
      "Fill in your personal information, education, work experience and skills.",
  },
  {
    number: "02",
    icon: "✨",
    title: "Generate Your Resume",
    description:
      "Turn your information into a clean and professionally formatted resume.",
  },
  {
    number: "03",
    icon: "📥",
    title: "Download & Apply",
    description:
      "Download your resume as a PDF and start applying for opportunities.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            How It Works
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Create Your Resume in 3 Simple Steps
          </h2>
          <p className="mt-4 text-gray-500">
            No complicated process. Just three simple steps to get your resume
            ready.
          </p>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="relative text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-50 text-3xl">
                {step.icon}
              </div>
              <span className="mt-6 block text-sm font-extrabold tracking-widest text-indigo-600">
                STEP {step.number}
              </span>
              <h3 className="mt-3 text-xl font-bold text-gray-900">
                {step.title}
              </h3>
              <p className="mx-auto mt-3 max-w-xs leading-7 text-gray-500">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
