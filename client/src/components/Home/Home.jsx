import React from "react";

import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

import Hero from "./Hero";
import Features from "./Features";
import About from "./About";
import HowItWorks from "./HowItWorks";
import WhyChooseUs from "./WhyChooseUs";
import CTA from "./CTA";

const Home = () => {
  const resumeId = localStorage.getItem("resumeId");
  return (
    <>
      <Navbar />

      <main>
        <Hero resumeId={resumeId} />
        <Features />
        <About resumeId={resumeId} />
        <HowItWorks />
        <WhyChooseUs />
        <CTA resumeId={resumeId} />
      </main>

      <Footer />
    </>
  );
};

export default Home;
