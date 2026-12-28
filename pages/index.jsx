import HomeInteractions from "../components/HomeInteractions";
import Head from "next/head";
import IconSprite from "../components/IconSprite";
import Header from "../components/Header";
import Hero from "../components/Hero";
import AgencyOverview from "../components/AgencyOverview";
import { useState } from "react";
import Packages from "../components/Packages";
import Portfolio from "../components/Portfolio";
import {
  Partners,
  ServiceDirectory,
  GrowthBanner,
  AgencyNumbers,
  Consultation,
} from "../components/AgencySections";
import Process from "../components/Process";

import Services from "../components/Services";

import Newsletter from "../components/Newsletter";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import NewsletterPopup from "../components/NewsletterPopup";

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState("");
  function requestQuote(label) {
    setSelectedPlan(label);
    requestAnimationFrame(() => {
      const form = document.getElementById("gform_7");
      form.querySelector("input[name=name]").focus({ preventScroll: true });
      form.scrollIntoView({
        block: "center",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    });
  }
  return (
    <>
      <Head>
        <title>Raptorwebdesign | Web Design &amp; Digital Marketing</title>
      </Head>
      <HomeInteractions />
      <IconSprite />
      <a className="skip-link screen-reader-text" href="#main-content">
        Skip to content
      </a>
      <div className="wrapper">
        <Header />
        <main className="site-content" id="main-content" role="main">
          <Hero selectedPlan={selectedPlan} />
          <Partners />
          <AgencyOverview />
          <ServiceDirectory onSelect={requestQuote} />
          <Packages onSelect={requestQuote} />
          <Portfolio />
          <Process />
          <GrowthBanner />
          <AgencyNumbers />

          <Services />
          <Newsletter />
          <Contact />
          <Consultation />
        </main>
        <Footer />
        <NewsletterPopup />
      </div>
    </>
  );
}
