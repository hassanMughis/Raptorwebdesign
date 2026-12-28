import { useEffect } from "react";

// Preserve dependency order while allowing the browser to fetch scripts in parallel.
const sources = [
  "/assets/vendor/js/jquery/jquery.min.js",
  "/assets/vendor/js/jquery/jquery-migrate.min.js",
  "/assets/theme/build/assets/js/index-DXpf9yU9.js",
  "/assets/vendor/js/dist/dom-ready.min.js",
  "/assets/vendor/js/dist/hooks.min.js",
  "/assets/vendor/js/dist/i18n.min.js",
  "/assets/vendor/js/dist/a11y.min.js",
  "/assets/theme/assets/vendors/dimbox/js/dimbox.min.js",
  "/assets/theme/build/react/blocks/layouts/dst-cards/view.js",
  "/assets/theme/build/react/blocks/layouts/dst-marquee/view.js",
  "/assets/theme/build/react/blocks/layouts/dst-wrapper/view.js",
  "/assets/theme/build/react/blocks/components/dst-media/view.js",
  "/assets/theme/build/react/blocks/layouts/dst-testimonial-quote/view.js",
  "/assets/theme/build/react/blocks/layouts/dst-tabs/view.js",
  "/assets/theme/build/react/blocks/layouts/dst-horizontal-accordion/view.js",
  "/assets/theme/build/react/blocks/layouts/dst-floating-popup/view.js"
];

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.async = false;
    if (src.includes("/build/assets/js/")) script.type = "module";
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error("Unable to load " + src));
    document.body.appendChild(script);
  });
}

let loading;
export default function HomeInteractions() {
  useEffect(() => {
    // The legacy menus and sliders modify the DOM. Start them after hydration.
    loading ??= Promise.all(sources.map(loadScript)).then(() => {
      document.dispatchEvent(new Event("homepage:ready", { bubbles: true }));
      window.dispatchEvent(new Event("resize"));
    });
  }, []);
  return null;
}
