import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./components/Home/Home";
import ResumeTemplate from "./components/ResumeTemplate/ResumeTemplate";
import CreateResume from "./components/CreateResume/CreateResume";
import PrivacyPolicy from "./components/PrivacyPolicy/PrivacyPolicy";
import TermsAndConditions from "./components/TermsAndConditions/TermsAndConditions";
import NotFound from "./components/NotFound/NotFound";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />

      <Route path="/resume-preview/:id" element={<ResumeTemplate />} />
      <Route path="/create-resume" element={<CreateResume />} />
      <Route path="/edit-resume/:id" element={<CreateResume />} />

      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<TermsAndConditions />} />

      {/* 404 - Page Not Found */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
