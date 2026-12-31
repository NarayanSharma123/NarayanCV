import React from "react";

const Footer = () => {
  const resumeId = localStorage.getItem("resumeId");

  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="/" className="text-2xl font-extrabold text-gray-900">
              Narayan <span className="text-indigo-600">CV.</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-500">
              Create professional resumes with ease. Present your skills,
              highlight your experience and take the next step in your career.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-gray-900">Quick Links</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-500">
              <a href="/" className="hover:text-indigo-600">
                Home
              </a>
              <a href="#features" className="hover:text-indigo-600">
                Features
              </a>
              <a href="#how-it-works" className="hover:text-indigo-600">
                How It Works
              </a>
              <a href="#about" className="hover:text-indigo-600">
                About Us
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-900">Our Tools</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-500">
              <a
                href={
                  resumeId ? `/resume-preview/${resumeId}` : "/create-resume"
                }
                className="hover:text-indigo-600"
              >
                {resumeId ? "View Resume" : "Create Resume"}
              </a>

              <a
                href={
                  resumeId ? `/resume-preview/${resumeId}` : "/create-resume"
                }
                className="hover:text-indigo-600"
              >
                {resumeId ? "View PDF Resume" : "Create PDF Resume"}
              </a>

              <a
                href={
                  resumeId ? `/resume-preview/${resumeId}` : "/create-resume"
                }
                className="hover:text-indigo-600"
              >
                {resumeId ? "View & Print Resume" : "Create & Print Resume"}
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-900">Legal & Support</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-500">
              <a href="/privacy-policy" className="hover:text-indigo-600">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-indigo-600">
                Terms & Conditions
              </a>
              {/* <a href="/contact" className="hover:text-indigo-600">
                Contact Us
              </a>
              <a href="/help" className="hover:text-indigo-600">
                Help Center
              </a> */}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Narayan CV. All rights reserved.
          </p>

          <a
            href="#"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
