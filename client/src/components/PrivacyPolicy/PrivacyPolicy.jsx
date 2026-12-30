import React from "react";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  const lastUpdated = "December 30, 2026";

  const sections = [
    {
      title: "1. Introduction",
      content: (
        <p>
          Welcome to Narayan CV. We respect your privacy and are committed to
          protecting your personal information. This Privacy Policy explains how
          we collect, use, store, and protect your information when you use our
          website and resume-building services.
        </p>
      ),
    },
    {
      title: "2. Information We Collect",
      content: (
        <>
          <p>
            When you use Narayan CV, we may collect the following information:
          </p>
          <ul>
            <li>
              <strong>Personal Information:</strong> Your name, email address,
              phone number, and address.
            </li>
            <li>
              <strong>Resume Information:</strong> Your professional summary,
              career objective, education, work experience, skills, projects,
              certifications, achievements, languages, and other details you
              choose to add.
            </li>
            <li>
              <strong>Technical Information:</strong> Browser type, device
              information, IP address, and basic usage information where
              collected by our hosting or analytics services.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: "3. How We Use Your Information",
      content: (
        <>
          <p>We use the collected information to:</p>
          <ul>
            <li>Provide and operate our resume-building services.</li>
            <li>Create, save, retrieve, and update your resumes.</li>
            <li>Allow you to preview, download, and print your resumes.</li>
            <li>Maintain and improve website performance and functionality.</li>
            <li>Respond to your questions and support requests.</li>
            <li>
              Protect our website against misuse and unauthorized activity.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: "4. Data Storage and Security",
      content: (
        <p>
          Your resume information may be stored in our database so that you can
          access and update your resumes. We take reasonable technical and
          organizational measures to protect information against unauthorized
          access, alteration, disclosure, or destruction. However, no method of
          online transmission or electronic storage is completely secure, and we
          cannot guarantee absolute security.
        </p>
      ),
    },
    {
      title: "5. Sharing of Information",
      content: (
        <p>
          We do not sell or rent your personal information to third parties. We
          may share limited information with trusted service providers, such as
          hosting, database, or infrastructure providers, when necessary to
          operate our website. Information may also be disclosed when required
          by applicable law or to protect our legal rights and the safety of our
          users.
        </p>
      ),
    },
    {
      title: "6. Cookies and Similar Technologies",
      content: (
        <p>
          Our website or its service providers may use cookies and similar
          technologies to maintain website functionality, remember certain
          preferences, and understand website usage. You can manage cookies
          through your browser settings. Disabling cookies may affect some
          website features.
        </p>
      ),
    },
    {
      title: "7. Third-Party Services",
      content: (
        <p>
          Narayan CV may use third-party services for hosting, database
          management, website infrastructure, or other technical purposes. These
          services may process certain information as needed to provide their
          services and are governed by their own privacy policies. We encourage
          you to review those policies where applicable.
        </p>
      ),
    },
    {
      title: "8. Your Privacy Rights",
      content: (
        <>
          <p>Subject to applicable laws, you may have the right to:</p>
          <ul>
            <li>Request access to your personal information.</li>
            <li>Request correction of inaccurate information.</li>
            <li>
              Request deletion of your personal information and resume data.
            </li>
            <li>Raise concerns about how your information is being used.</li>
          </ul>
          <p>
            To make a privacy-related request, please contact us using the
            contact details provided on our website.
          </p>
        </>
      ),
    },
    {
      title: "9. Data Retention",
      content: (
        <p>
          We retain personal information and resume data for as long as
          necessary to provide our services, fulfil legitimate business
          purposes, resolve disputes, and comply with applicable legal
          obligations. You may contact us to request deletion of your data,
          subject to legal and operational requirements.
        </p>
      ),
    },
    {
      title: "10. Children's Privacy",
      content: (
        <p>
          Narayan CV is not intended to knowingly collect personal information
          from children in violation of applicable laws. If you believe a child
          has provided personal information without appropriate authorization,
          please contact us so that we can review the matter.
        </p>
      ),
    },
    {
      title: "11. Changes to This Privacy Policy",
      content: (
        <p>
          We may update this Privacy Policy from time to time to reflect changes
          in our services, practices, or applicable laws. Any updates will be
          published on this page along with the revised update date. We
          encourage you to review this page periodically.
        </p>
      ),
    },
    {
      title: "12. Contact Us",
      content: (
        <p>
          If you have any questions, concerns, or requests regarding this
          Privacy Policy or your personal information, please contact us through
          our website's Contact page.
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
            <span className="text-gray-800">Privacy Policy</span>
          </div>

          <span className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold mb-5">
            YOUR PRIVACY MATTERS
          </span>

          <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight">
            Privacy Policy
          </h1>

          <p className="mt-5 text-gray-600 text-base sm:text-lg max-w-2xl leading-relaxed">
            Your privacy is important to us. Learn how Narayan CV handles and
            protects your personal information.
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
              <strong>Our Commitment:</strong> The information you provide while
              creating your resume is used to deliver and improve the Narayan CV
              service. We do not sell or rent your personal information.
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
              Thank you for trusting Narayan CV.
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

export default PrivacyPolicy;
