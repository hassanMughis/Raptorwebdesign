import Head from "next/head";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import pages from "../data/sitePages.json";
import Header from "../components/Header";
import Footer from "../components/Footer";
import IconSprite from "../components/IconSprite";
import HomeInteractions from "../components/HomeInteractions";
import Contact from "../components/Contact";
import ContactForm from "../components/ContactForm";

const groups = {
  "Web design": ["web-design", "web-design/custom-website-design", "web-development", "ecommerce", "services"],
  Branding: ["branding-agency", "branding-agency/branding-strategy", "branding-agency/brand-identity", "logo-design", "branding-agency/rebranding"],
  Marketing: Object.keys(pages).filter(key => /^(digital-marketing|consulting-services)/.test(key)),
  "Our work": ["web-design-portfolio", "case-studies", "video-case-studies", "before-after", "companies-served", "reviews"],
  Agency: ["about", "press", "digital-trends", "aihub", "contact", "request-a-proposal"],
  Information: ["privacy-policy", "accessibility"]
};

function Directory({ services }) {
  return <section className="pageDirectory">
    {services ? <h2>Explore our services</h2> : <h1>Sitemap</h1>}
    <div>{Object.entries(groups).slice(0, services ? 3 : undefined).map(([group, keys]) =>
      <section key={group}>
        <h3>{group}</h3>
        {keys.map(key => <a key={key} href={"/" + key}>{pages[key]}</a>)}
      </section>
    )}</div>
  </section>;
}

const info = {
  "privacy-policy": "This development preview uses local assets. Form submissions are disabled. Please use sample information when testing the forms.",
  accessibility: "Use the skip link to go directly to the page content. You can also use the sitemap to reach every page in this preview. Accessibility testing is still in progress."
};

export function getStaticPaths() {
  return { paths: Object.keys(pages).map(key => ({ params: { slug: key.split("/") } })), fallback: false };
}

export async function getStaticProps({ params }) {
  const route = params.slug.join("/");
  if (!Object.hasOwn(pages, route)) return { notFound: true };
  const markup = info[route] || route === "sitemap" ? "" :
    await readFile(path.join(process.cwd(), "data/pages", params.slug.join("_") + ".html"), "utf8");
  return { props: { route, markup } };
}

function Inquiry() {
  const [slot, setSlot] = useState(null);
  useEffect(() => setSlot(document.getElementById("inquiry-slot")), []);
  return slot && createPortal(<ContactForm />, slot);
}

export default function InnerPage({ route, markup }) {
  const inquiry = markup.includes("inquiry-slot");
  function expand(event) {
    const button = event.target.closest(".dst-ba-card__toggle");
    if (!button) return;
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    button.closest(".dst-ba-card").classList.toggle("showFull", open);
    button.textContent = open ? "View less" : "View more";
  }
  return <>
    <Head>
      <title>{pages[route]} | Raptorwebdesign</title>
      <link rel="stylesheet" href="/assets/styles/inner.css" />
      <link rel="stylesheet" href="/assets/styles/pages.css" />
    </Head>
    <HomeInteractions />
    <IconSprite />
    <a className="skip-link screen-reader-text" href="#main-content">Skip to content</a>
    <div className="wrapper innerPreview">
      <Header />
      <main className="site-content" id="main-content">
        {markup && <div className="pageBlocks" onClick={expand} dangerouslySetInnerHTML={{ __html: markup }} />}
        {info[route] && <section className="pageDirectory"><h1>{pages[route]}</h1><p>{info[route]}</p><a href="/sitemap">Sitemap</a></section>}
        {["services", "sitemap"].includes(route) && <Directory services={route === "services"} />}
        {inquiry ? <Inquiry /> : <Contact />}
      </main>
      <Footer />
      <small className="sampleLabel">Design preview · Sample content and client claims</small>
    </div>
  </>;
}
