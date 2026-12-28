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
document.addEventListener(
  "click",
  (event) => {
    if (
      event.target.closest(
        '[data-ds-case-video], [aria-controls="dst_dialog_video_1"]',
      )
    ) {
      event.preventDefault();
      event.stopImmediatePropagation();
      alert(
        "This video is available on the original Digital Silk website. It is not included in this local preview.",
      );
    }
  },
  true,
);
