window.ds = {
  theme_url: "/assets/theme",
  raq_flow: { enabled: false },
  enableFooterAccordions: "",
};
document.addEventListener(
  "submit",
  (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    alert("Local preview. No information was sent.");
  },
  true,
);
