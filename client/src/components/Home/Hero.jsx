import React from "react";

const Hero = ({ resumeId }) => {
  return (
    <section className="overflow-hidden bg-gradient-to-b from-indigo-50/70 to-white">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:grid-cols-2 lg:px-8 lg:py-28">
        <div>
          <span className="mb-6 inline-flex rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-semibold text-indigo-600">
            Your Career Starts Here
          </span>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Your Skills Deserve A{" "}
            <span className="text-indigo-600">Better Resume.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            Create a professional resume in minutes. Simply enter your details,
            generate your resume, and download it as a PDF.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href={resumeId ? `/resume-preview/${resumeId}` : "/create-resume"}
              className="rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
            >
              {resumeId ? "View My Resume →" : "Create My Resume →"}
            </a>

            <a
              href="#how-it-works"
              className="rounded-xl border border-gray-200 bg-white px-7 py-3.5 font-semibold text-gray-700 transition hover:border-indigo-300 hover:text-indigo-600"
            >
              How It Works
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-500">
            <span>✓ No signup required</span>
            <span>✓ No profile picture needed</span>
            <span>✓ PDF download</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-indigo-200/50 blur-3xl" />
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-purple-200/50 blur-3xl" />

          <div className="relative rotate-2 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl shadow-indigo-100 sm:p-8">
            <div className="flex items-center gap-4 border-b border-gray-100 pb-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-xl font-bold text-indigo-600">
                JD
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">John Doe</h3>
                <p className="text-sm text-indigo-600">Frontend Developer</p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                  Profile
                </h4>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Passionate developer with experience in building modern and
                  responsive web applications.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                  Experience
                </h4>
                <div className="mt-3">
                  <div className="h-2 w-3/4 rounded bg-gray-200" />
                  <div className="mt-2 h-2 w-full rounded bg-gray-100" />
                  <div className="mt-2 h-2 w-5/6 rounded bg-gray-100" />
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                  Education
                </h4>
                <div className="mt-3">
                  <div className="h-2 w-2/3 rounded bg-gray-200" />
                  <div className="mt-2 h-2 w-1/2 rounded bg-gray-100" />
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                  Skills
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["React", "JavaScript", "HTML", "CSS"].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-8 rounded-xl border border-gray-100 bg-white px-5 py-3 shadow-xl">
            <p className="text-sm font-bold text-gray-900">✓ Resume Ready!</p>
            <p className="text-xs text-gray-500">Professional PDF format</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
