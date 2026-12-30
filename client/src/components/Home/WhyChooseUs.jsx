import React from "react";

const benefits = [
  {
    icon: "🙌",
    title: "Easy for Everyone",
    description:
      "Whether you are a student, fresher or experienced professional, creating a resume is simple.",
  },
  {
    icon: "🎨",
    title: "No Design Skills Needed",
    description:
      "You don't need to know graphic design to create a clean and professional resume.",
  },
  {
    icon: "💼",
    title: "Job Application Ready",
    description:
      "Present your qualifications in an organized format suitable for job applications.",
  },
  {
    icon: "📂",
    title: "Download Anytime",
    description:
      "Get your resume in PDF format so you can save, print and share it.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-gray-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            Why Choose Us
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            A Better Way to Create Your Resume
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="flex gap-5 rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:shadow-lg"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-2xl">
                {benefit.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {benefit.title}
                </h3>
                <p className="mt-2 leading-7 text-gray-500">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
