import React from "react";

const CTA = ({ resumeId }) => {
  const hasResume = Boolean(resumeId);

  return (
    <section className="bg-white px-5 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-indigo-600 px-6 py-16 text-center shadow-xl shadow-indigo-100 sm:px-12">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          {hasResume
            ? "Your Professional Resume Is Ready!"
            : "Ready to Build a Resume That Stands Out?"}
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-indigo-100">
          {hasResume
            ? "Your resume is ready. View it, download your PDF, and get ready for new career opportunities."
            : "Take the next step in your career. Create a professional resume quickly and get ready for new opportunities."}
        </p>

        <a
          href={hasResume ? `/resume-preview/${resumeId}` : "/create-resume"}
          className="mt-9 inline-flex rounded-xl bg-white px-8 py-4 font-bold text-indigo-700 shadow-lg transition hover:-translate-y-1 hover:bg-indigo-50"
        >
          {hasResume ? "View My Resume →" : "Create My Resume →"}
        </a>

        <p className="mt-5 text-sm text-indigo-200">
          Simple • Professional • Easy to Download
        </p>
      </div>
    </section>
  );
};

export default CTA;
