import React from "react";

const About = ({ resumeId }) => {
  return (
    <section id="about" className="bg-gray-50 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm sm:p-12">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
            📋
          </div>
          <h3 className="mt-7 text-2xl font-bold text-gray-900">
            Your Career. Your Resume.
          </h3>
          <p className="mt-4 leading-8 text-gray-500">
            Present your education, experience, skills and achievements in a
            clear and organized way.
          </p>
          <div className="mt-8 space-y-4">
            {[
              "Simple resume creation",
              "Professional formatting",
              "Easy PDF export",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-gray-700">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-600">
                  ✓
                </span>
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            About Narayan CV
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
            Making Professional Resume Creation Simple.
          </h2>
          <p className="mt-6 leading-8 text-gray-600">
            Narayan CV is designed to make resume creation easier for students,
            freshers and professionals. You don't need design skills or
            complicated software to create a professional-looking resume.
          </p>
          <p className="mt-4 leading-8 text-gray-600">
            Just enter your details, generate your resume and download it as a
            PDF. Focus on presenting your skills and finding your next
            opportunity.
          </p>

          <a
            href={resumeId ? `/resume-preview/${resumeId}` : "/create-resume"}
            className="mt-8 inline-flex items-center gap-2 font-bold text-indigo-600 hover:text-indigo-700"
          >
            {resumeId ? "View Your Resume" : "Create Your Resume"}{" "}
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
