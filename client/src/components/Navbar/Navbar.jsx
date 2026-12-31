import React from "react";
import { useParams } from "react-router-dom";

const Navbar = () => {
  const resumeId = localStorage.getItem("resumeId");
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a
          href="/"
          className="text-2xl font-extrabold tracking-tight text-gray-900"
        >
          Narayan <span className="text-indigo-600">CV.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="/"
            className="text-sm font-medium text-gray-600 transition hover:text-indigo-600"
          >
            Home
          </a>
          <a
            href="#features"
            className="text-sm font-medium text-gray-600 transition hover:text-indigo-600"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="text-sm font-medium text-gray-600 transition hover:text-indigo-600"
          >
            How It Works
          </a>
          <a
            href="#about"
            className="text-sm font-medium text-gray-600 transition hover:text-indigo-600"
          >
            About
          </a>
        </div>

        {!resumeId ? (
          <a
            href="/create-resume"
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
          >
            Create Resume
          </a>
        ) : (
          <a
            href={`/resume-preview/${resumeId}`}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
          >
            View Resume
          </a>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
