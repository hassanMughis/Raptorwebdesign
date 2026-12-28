import HomeInteractions from "../components/HomeInteractions";
import Head from "next/head";
import IconSprite from "../components/IconSprite";
import Header from "../components/Header";
import Hero from "../components/Hero";
import DesignResults from "../components/DesignResults";
import AgencyOverview from "../components/AgencyOverview";
import { useState } from "react";
import Packages from "../components/Packages";
import {
  Partners,
  ServiceDirectory,
  AboutAgency,
  CustomerExperience,
  GrowthBanner,
  AgencyNumbers,
  Consultation,
} from "../components/AgencySections";
import Process from "../components/Process";
import Testimonials from "../components/Testimonials";
import Services from "../components/Services";

import Differentiators from "../components/Differentiators";
import Locations from "../components/Locations";
import Newsletter from "../components/Newsletter";
import Awards from "../components/Awards";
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
        <title>
          Web Design &amp; Digital Marketing Agency Growing Brands | Digital
          Silk
        </title>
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
          <DesignResults />
          <Partners />
          <AgencyOverview />
          <ServiceDirectory onSelect={requestQuote} />
          <AboutAgency />
          <Packages onSelect={requestQuote} />
          <CustomerExperience />
          <Process />
          <GrowthBanner />
          <AgencyNumbers />
          <Testimonials />
          <Services />
          <Differentiators />
          <Locations />
          <Newsletter />
          <Awards />
          <Contact />
          <Consultation />
        </main>
        <Footer />
        <NewsletterPopup />
      </div>
    </>
  );
}
