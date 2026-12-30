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
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Features />
        <About />
        <HowItWorks />
        <WhyChooseUs />
        <CTA />
      </main>

      <Footer />
    </>
  );
};

export default Home;
