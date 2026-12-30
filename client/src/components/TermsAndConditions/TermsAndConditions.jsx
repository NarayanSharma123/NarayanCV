import React from "react";
import { Link } from "react-router-dom";

const TermsAndConditions = () => {
  const lastUpdated = "December 30, 2026";

  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: (
        <p>
          Welcome to Narayan CV. By accessing or using our website and services,
          you agree to comply with these Terms and Conditions. If you do not
          agree with any part of these terms, please do not use our website.
        </p>
      ),
    },
    {
      title: "2. About Our Services",
      content: (
        <p>
          Narayan CV is an online resume-building platform that allows users to
          create, edit, preview, download, and print professional resumes. We
          provide tools and templates to help users prepare their resumes
          conveniently.
        </p>
      ),
    },
    {
      title: "3. User Responsibilities",
      content: (
        <>
          <p>By using Narayan CV, you agree that:</p>
          <ul>
            <li>You will provide accurate and truthful information.</li>
            <li>
              You are responsible for the information included in your resume.
            </li>
            <li>
              You will not use the website for illegal or fraudulent activities.
            </li>
            <li>
              You will not attempt to disrupt or damage the website or its
              services.
            </li>
            <li>
              You will not misuse, exploit, or interfere with website
              functionality.
            </li>
            <li>
              You will use the platform in compliance with applicable laws.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: "4. Resume Content and Accuracy",
      content: (
        <p>
          You are solely responsible for the accuracy, authenticity, and
          completeness of the information you provide in your resume. Narayan CV
          does not independently verify your education, work experience, skills,
          certifications, achievements, or other information. We are not
          responsible for any consequences arising from false, misleading, or
          inaccurate information provided by users.
        </p>
      ),
    },
    {
      title: "5. Intellectual Property",
      content: (
        <p>
          The Narayan CV name, branding, website design, interface, original
          content, and platform elements are owned by or licensed to Narayan CV
          unless otherwise stated. You may not copy, reproduce, distribute,
          modify, or commercially exploit our website content or branding
          without prior permission. You retain responsibility for the personal
          information and content you submit to create your resume.
        </p>
      ),
    },
    {
      title: "6. Acceptable Use",
      content: (
        <>
          <p>You must not:</p>
          <ul>
            <li>
              Use Narayan CV to create fraudulent or misleading documents.
            </li>
            <li>Attempt unauthorized access to our systems or databases.</li>
            <li>Upload malicious code or harmful content.</li>
            <li>Use automated methods to overload or disrupt our services.</li>
            <li>
              Copy or misuse the platform for unauthorized commercial purposes.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: "7. Service Availability",
      content: (
        <p>
          We aim to keep Narayan CV accessible and functional. However, we do
          not guarantee uninterrupted or error-free availability. The website
          may occasionally experience maintenance, technical issues, downtime,
          or changes to its features. We reserve the right to modify, suspend,
          or discontinue any part of the service when necessary.
        </p>
      ),
    },
    {
      title: "8. Downloads and Printed Resumes",
      content: (
        <p>
          Our platform may provide options to download or print resumes. The
          final appearance of downloaded or printed documents may vary depending
          on your browser, device, printer, and document settings. You are
          responsible for reviewing your resume before sharing it with employers
          or other parties.
        </p>
      ),
    },
    {
      title: "9. Third-Party Services and Links",
      content: (
        <p>
          Our website may use or link to third-party services, websites, or
          infrastructure providers. We do not control and are not responsible
          for the content, availability, security, or privacy practices of
          third-party services. Your use of those services may be subject to
          their own terms and policies.
        </p>
      ),
    },
    {
      title: "10. Disclaimer",
      content: (
        <p>
          Narayan CV provides resume-building tools for general informational
          and convenience purposes. We do not guarantee employment, job
          interviews, career advancement, or acceptance of any resume by an
          employer. Users are responsible for reviewing and verifying their
          final documents before use.
        </p>
      ),
    },
    {
      title: "11. Limitation of Liability",
      content: (
        <p>
          To the extent permitted by applicable law, Narayan CV shall not be
          liable for indirect, incidental, special, or consequential losses
          arising from the use or inability to use our services, including loss
          of data, employment opportunities, or business opportunities. Nothing
          in these terms excludes liability that cannot legally be excluded
          under applicable law.
        </p>
      ),
    },
    {
      title: "12. Privacy",
      content: (
        <p>
          Your use of Narayan CV is also governed by our Privacy Policy, which
          explains how we collect, use, and protect your information. Please
          review our{" "}
          <Link
            to="/privacy-policy"
            className="text-indigo-600 font-medium hover:underline"
          >
            Privacy Policy
          </Link>
          .
        </p>
      ),
    },
    {
      title: "13. Changes to These Terms",
      content: (
        <p>
          We may update or modify these Terms and Conditions from time to time.
          Updated terms will be published on this page with a revised update
          date. Your continued use of Narayan CV after changes are published
          constitutes acceptance of the updated terms, to the extent permitted
          by applicable law.
        </p>
      ),
    },
    {
      title: "14. Termination of Access",
      content: (
        <p>
          We reserve the right to restrict or suspend access to our services if
          a user violates these terms, misuses the platform, or engages in
          activities that may harm our website, users, or services.
        </p>
      ),
    },
    {
      title: "15. Governing Law",
      content: (
        <p>
          These Terms and Conditions shall be governed by the applicable laws of
          India. Any disputes arising in connection with these terms or the use
          of our services shall be subject to the jurisdiction of the competent
          courts in India.
        </p>
      ),
    },
    {
      title: "16. Contact Us",
      content: (
        <p>
          If you have any questions or concerns regarding these Terms and
          Conditions, please contact us through the Contact page available on
          our website.
        </p>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-16">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-5">
            <Link to="/" className="hover:text-indigo-600">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-800">Terms & Conditions</span>
          </div>

          <span className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold mb-5">
            WEBSITE USAGE GUIDELINES
          </span>

          <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight">
            Terms & Conditions
          </h1>

          <p className="mt-5 text-gray-600 text-base sm:text-lg max-w-2xl leading-relaxed">
            Please read these terms carefully before using Narayan CV and its
            resume-building services.
          </p>

          <p className="mt-6 text-sm text-gray-500">
            Last Updated: {lastUpdated}
          </p>
        </div>
      </section>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-12">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm">
          <div className="mb-10 p-5 rounded-xl bg-indigo-50 border border-indigo-100">
            <p className="text-sm text-indigo-900 leading-relaxed">
              <strong>Important:</strong> By using Narayan CV, you agree to
              follow these Terms and Conditions. Please make sure you understand
              your responsibilities when creating and using resumes through our
              platform.
            </p>
          </div>

          <div className="space-y-10">
            {sections.map((section, index) => (
              <section key={index}>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                  {section.title}
                </h2>

                <div className="text-sm sm:text-base text-gray-600 leading-7 space-y-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2">
                  {section.content}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-12 pt-7 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Thank you for using Narayan CV.
            </p>

            <Link
              to="/"
              className="inline-flex mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TermsAndConditions;
