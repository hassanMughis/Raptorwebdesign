import { useEffect, useRef, useState } from "react";
import gallery from "../data/portfolio.json";
import styles from "./Portfolio.module.css";

const rows = [
  {
    id: "row-1",
    direction: -1,
    speed: 1.0,
    items: [
      {
        name: "Brand Identity System",
        category: "Branding",
        description:
          "Cohesive visual identity guidelines, color systems, typography, and print-ready brand collateral.",
        image: "/assets/images/2026/08/Branding-Brand-Identity.png.webp",
        studio: true,
      },
      {
        name: "Acqualina Resort",
        category: "Hospitality",
        description:
          "Luxury beachfront resort website with immersive visual storytelling and a streamlined booking flow.",
        image: "/assets/images/2026/07/Acqualina-portfolio-image-new.jpg.webp",
      },
      {
        name: "Minimalist Web Design",
        category: "Custom Web Design",
        description:
          "Clean responsive web and mobile storefront pairing airy product photography with effortless browsing.",
        image: "/assets/images/2026/08/Custom-Web-Design-Image.jpg.webp",
        studio: true,
      },
      {
        name: "Massimo Motor",
        category: "Automotive",
        description:
          "High-impact direct-to-consumer off-road vehicle platform designed for bold product discovery.",
        image: "/assets/images/2026/07/Massimo-Motor-portfolio-image.png.webp",
      },
      {
        name: "Platform Integration UI",
        category: "Web Development",
        description:
          "Modern SaaS web architecture connecting CMS, CRM, analytics, payments, and search seamlessly.",
        image:
          "/assets/images/2026/08/02-Web-Development-Platform-Integration.jpg.webp",
        studio: true,
      },
      {
        name: "Paul Stuart",
        category: "Fashion eCommerce",
        description:
          "Editorial luxury apparel storefront engineered for elevated merchandising and fast checkout.",
        image:
          "/assets/images/2026/08/Custom-eCommerce-Website-Design-1.jpg.webp",
        studio: true,
      },
      {
        name: "Northwestern University",
        category: "Education",
        description:
          "Dynamic university web experience showcasing programs, student stories, and responsive mobile UX.",
        image:
          "/assets/images/2026/07/Northwestern-University-portfolio-image.jpg.webp",
      },
    ],
  },
  {
    id: "row-2",
    direction: 1,
    speed: 1.12,
    items: [
      {
        name: "TRC Healthcare",
        category: "Healthcare",
        description:
          "Trusted clinical education platform organizing resources and continuing education at enterprise scale.",
        image: "/assets/images/2026/07/TRC-Healthcare-portfolio-image.jpg.webp",
      },
      {
        name: "Editorial Storefront UX",
        category: "UX Design",
        description:
          "Refined fashion eCommerce interface built around guided discovery, filtering, and visual polish.",
        image:
          "/assets/images/2026/08/Senior-Level-Design-Team-On-Every-Project.jpg.webp",
        studio: true,
      },
      {
        name: "Bang & Olufsen",
        category: "Luxury Audio",
        description:
          "Atmospheric flagship digital experience highlighting iconic acoustic craftsmanship and product detail.",
        image:
          "/assets/images/2026/09/BangOlufsen-portfolio-image-optimized.jpg.webp",
      },
      {
        name: "Conversion Analytics UI",
        category: "Performance UX",
        description:
          "Data-informed landing page and conversion dashboards focused on measurable engagement growth.",
        image: "/assets/images/2026/08/Results-You-Can-Measure.png.webp",
        studio: true,
      },
      {
        name: "RE/MAX Costa Rica",
        category: "Real Estate",
        description:
          "Location-driven property discovery platform with interactive regional maps and instant search filters.",
        image:
          "/assets/images/2026/09/REMAX-portfolio-new-image-optimized-1200x764.png.webp",
      },
      {
        name: "Enterprise Systems Suite",
        category: "Multi-Industry",
        description:
          "Scalable design system templates tailored across healthcare, finance, industrial, and retail sectors.",
        image: "/assets/images/2026/08/Deep-Industry-Experience.jpg.webp",
        studio: true,
      },
      {
        name: "Ventura Foods",
        category: "Food & Beverage",
        description:
          "Culinary innovation hub combining bold photography, product catalogs, and mobile-first recipes.",
        image: "/assets/images/2026/08/Ventura-Foods-portfolio-image-new.webp",
      },
    ],
  },
  {
    id: "row-3",
    direction: -1,
    speed: 0.9,
    items: [
      {
        name: "Massimo Motor",
        category: "Automotive",
        description:
          "High-impact direct-to-consumer off-road vehicle platform designed for bold product discovery.",
        image: "/assets/images/2026/07/Massimo-Motor-portfolio-image.png.webp",
      },
      {
        name: "Ventura Foods",
        category: "Food & Beverage",
        description:
          "Culinary innovation hub combining bold photography, product catalogs, and mobile-first recipes.",
        image: "/assets/images/2026/08/Ventura-Foods-portfolio-image-new.webp",
      },
      {
        name: "Layered Platform Design",
        category: "Web Architecture",
        description:
          "Modular digital platform blueprint uniting storefronts, analytics, and scalable UI components.",
        image: "/assets/images/2026/08/07-Launch-Ongoing-Optimization.jpg.webp",
        studio: true,
      },
      {
        name: "TRC Healthcare Portal",
        category: "Enterprise Healthcare",
        description:
          "Streamlined clinician portal making evidence-based nutrition and drug intelligence easy to access.",
        image: "/assets/images/2026/12/TRC-Healthcare.jpg.webp",
      },
      {
        name: "Brand Identity System",
        category: "Branding",
        description:
          "Cohesive visual identity guidelines, color systems, typography, and print-ready brand collateral.",
        image: "/assets/images/2026/08/Branding-Brand-Identity.png.webp",
        studio: true,
      },
      {
        name: "Northwestern University",
        category: "Education",
        description:
          "Dynamic university web experience showcasing programs, student stories, and responsive mobile UX.",
        image:
          "/assets/images/2026/07/Northwestern-University-portfolio-image.jpg.webp",
      },
      {
        name: "RE/MAX Costa Rica",
        category: "Real Estate",
        description:
          "Location-driven property discovery platform with interactive regional maps and instant search filters.",
        image:
          "/assets/images/2026/09/REMAX-portfolio-new-image-optimized-1200x764.png.webp",
      },
    ],
  },
];

export default function Portfolio() {
  const [filter, setFilter] = useState("Featured");
  const featured = filter === "Featured";
  const sectionRef = useRef(null);
  const showcaseRef = useRef(null);
  const trackRefs = useRef([]);
  const viewportRefs = useRef([]);
  const dialogRef = useRef(null);
  const didDragRef = useRef(false);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    const showcase = showcaseRef.current;
    if (!featured || !section || !showcase) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let rafId = null;
    let currentProgress = 0.5;
    let targetProgress = 0.5;
    let currentDrag = 0;
    let targetDrag = 0;
    let initialized = false;

    const dragState = {
      active: false,
      dragged: false,
      rowDir: -1,
      startX: 0,
      startY: 0,
      startDrag: 0,
      lastX: 0,
      lastTime: 0,
      velocity: 0,
    };

    const getRowMetrics = (index) => {
      const track = trackRefs.current[index];
      const viewport = viewportRefs.current[index];
      if (!track || !viewport) return null;
      const viewportWidth = section.clientWidth || window.innerWidth || 1440;
      const overflow = Math.max(0, track.scrollWidth - viewportWidth);
      const maxSide = Math.max(0, overflow / 2 - 24);
      return { track, overflow, maxSide };
    };

    const getDragLimit = () => {
      let minSide = Infinity;
      for (let i = 0; i < rows.length; i += 1) {
        const m = getRowMetrics(i);
        if (m) minSide = Math.min(minSide, m.maxSide);
      }
      return Number.isFinite(minSide) ? Math.max(0, minSide * 0.9) : 0;
    };

    const clampDrag = (value) => {
      const limit = getDragLimit();
      return Math.max(-limit, Math.min(limit, value));
    };

    const getTargetProgress = () => {
      if (reducedMotion.matches) return 0.5;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = vh + rect.height;
      return Math.max(0, Math.min(1, (vh - rect.top) / total));
    };

    const applyTransforms = (progress, dragOffset) => {
      const shift = progress - 0.5;
      const vw = window.innerWidth || 1440;
      const baseCap = vw < 680 ? 520 : 900;

      rows.forEach((row, index) => {
        const metrics = getRowMetrics(index);
        if (!metrics) return;
        const { track, overflow, maxSide } = metrics;
        const safeScroll = Math.max(0, overflow - 48);
        const scrollTravel = Math.min(safeScroll, baseCap * row.speed);
        const scrollX = reducedMotion.matches
          ? row.direction * 28
          : shift * row.direction * scrollTravel;
        const dragX = dragOffset * row.direction * row.speed;
        const x = Math.max(-maxSide, Math.min(maxSide, scrollX + dragX));
        track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      });
    };

    const tick = () => {
      const pDiff = targetProgress - currentProgress;
      const dDiff = targetDrag - currentDrag;
      const dragEase = dragState.dragged ? 0.38 : 0.14;

      if (Math.abs(pDiff) < 0.0005 && Math.abs(dDiff) < 0.25) {
        currentProgress = targetProgress;
        currentDrag = targetDrag;
        applyTransforms(currentProgress, currentDrag);
        rafId = null;
        return;
      }

      currentProgress += pDiff * 0.16;
      currentDrag += dDiff * dragEase;
      applyTransforms(currentProgress, currentDrag);
      rafId = requestAnimationFrame(tick);
    };

    const requestTick = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleScroll = () => {
      targetProgress = getTargetProgress();
      if (!initialized) {
        initialized = true;
        currentProgress = targetProgress;
        applyTransforms(currentProgress, currentDrag);
        return;
      }
      requestTick();
    };

    const handleResize = () => {
      targetProgress = getTargetProgress();
      currentProgress = targetProgress;
      targetDrag = clampDrag(targetDrag);
      currentDrag = targetDrag;
      applyTransforms(currentProgress, currentDrag);
    };

    const handlePointerDown = (event) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      const rowEl = event.target.closest("[data-row-dir]");
      const rowDir = rowEl ? Number(rowEl.dataset.rowDir) : -1;

      dragState.active = true;
      dragState.dragged = false;
      dragState.rowDir = rowDir === 1 ? 1 : -1;
      dragState.startX = event.clientX;
      dragState.startY = event.clientY;
      dragState.startDrag = targetDrag;
      dragState.lastX = event.clientX;
      dragState.lastTime = performance.now();
      dragState.velocity = 0;
      didDragRef.current = false;
    };

    const handlePointerMove = (event) => {
      if (!dragState.active) return;

      const dx = event.clientX - dragState.startX;
      const dy = event.clientY - dragState.startY;

      if (!dragState.dragged) {
        if (Math.hypot(dx, dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          dragState.active = false;
          return;
        }
        dragState.dragged = true;
        didDragRef.current = true;
        showcase.dataset.dragging = "true";
      }

      const now = performance.now();
      const dt = Math.max(8, now - dragState.lastTime);
      dragState.velocity = (event.clientX - dragState.lastX) / dt;
      dragState.lastX = event.clientX;
      dragState.lastTime = now;

      targetDrag = clampDrag(dragState.startDrag + dx * dragState.rowDir);
      requestTick();
    };

    const handlePointerUp = () => {
      if (!dragState.active) return;
      const wasDragged = dragState.dragged;
      dragState.active = false;
      dragState.dragged = false;
      delete showcase.dataset.dragging;

      if (wasDragged) {
        const momentum = dragState.velocity * 150 * dragState.rowDir;
        targetDrag = clampDrag(targetDrag + momentum);
        requestTick();
        setTimeout(() => {
          didDragRef.current = false;
        }, 0);
      }
    };

    const handleWheel = (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      const rowEl = event.target.closest("[data-row-dir]");
      const rowDir = rowEl ? Number(rowEl.dataset.rowDir) : -1;
      targetDrag = clampDrag(targetDrag - event.deltaX * rowDir);
      requestTick();
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    showcase.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    showcase.addEventListener("wheel", handleWheel, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      showcase.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      showcase.removeEventListener("wheel", handleWheel);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [featured]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeProject && !dialog.open) {
      dialog.showModal();
    } else if (!activeProject && dialog.open) {
      dialog.close();
    }
  }, [activeProject]);

  function openProject(project) {
    setActiveProject(project);
  }

  function closeProject() {
    setActiveProject(null);
  }

  function handleBackdropClick(event) {
    if (event.target === dialogRef.current) {
      closeProject();
    }
  }

  function handleQuoteClick() {
    closeProject();
    requestAnimationFrame(() => {
      const form =
        document.getElementById("gform_7") || document.getElementById("quote");
      if (!form) return;
      const nameInput = form.querySelector("input[name=name]");
      if (nameInput) nameInput.focus({ preventScroll: true });
      form.scrollIntoView({
        block: "center",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    });
  }

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="portfolio-title"
    >
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.header}>
        <div className={styles.headingCopy}>
          <p className={styles.eyebrow}>Showcase</p>
          <h2 id="portfolio-title">
            Our <strong>Portfolio</strong>
          </h2>
          <p className={styles.subtitle}>
            Explore featured designs or choose an industry to browse design
            references.
          </p>
        </div>
        <div className={styles.headerAside}>
          <span className={styles.scrollCue} aria-hidden="true">
            <span className={styles.scrollDot} />
            {featured
              ? "Scroll or drag to explore"
              : "Select a design to enlarge"}
          </span>
          <a href="#quote" className={styles.cta}>
            Start Your Project <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div
        className={styles.filters}
        role="group"
        aria-label="Portfolio categories"
      >
        {["Featured", ...Object.keys(gallery)].map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
          >
            {key}
          </button>
        ))}
      </div>

      {!featured && (
        <div className={styles.references}>
          <p>{filter} design references from Web Design Torque</p>
          <div className={styles.samples}>
            {gallery[filter].map((file, i) => {
              const image = "/assets/portfolio/" + file;
              const name = filter + " design " + (i + 1);
              return (
                <button
                  type="button"
                  key={file}
                  aria-label={"Preview " + name}
                  onClick={() =>
                    openProject({
                      name,
                      category: "Design reference",
                      image,
                      reference: true,
                      description: "Design reference from Web Design Torque.",
                    })
                  }
                >
                  <img
                    loading="lazy"
                    src={image}
                    alt={name}
                    width="505"
                    height="505"
                  />
                  <span aria-hidden="true">&nearr;</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
      {featured && (
        <div ref={showcaseRef} className={styles.showcase}>
          <div className={styles.fadeLeft} aria-hidden="true" />
          <div className={styles.fadeRight} aria-hidden="true" />

          {rows.map((row, rowIndex) => (
            <div
              key={row.id}
              data-row-dir={row.direction}
              ref={(el) => {
                viewportRefs.current[rowIndex] = el;
              }}
              className={styles.rowViewport}
            >
              <div
                ref={(el) => {
                  trackRefs.current[rowIndex] = el;
                }}
                className={styles.track}
              >
                {row.items.map((project, itemIndex) => (
                  <button
                    type="button"
                    key={`${row.id}-${itemIndex}-${project.name}`}
                    className={`${styles.card} ${
                      project.studio ? styles.studioCard : ""
                    }`}
                    onClick={() => {
                      if (didDragRef.current) return;
                      openProject(project);
                    }}
                    aria-label={`Preview ${project.name} (${project.category})`}
                  >
                    <span className={styles.screen}>
                      <img
                        src={project.image}
                        alt={`${project.name} — ${project.category} web design screen`}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />
                    </span>
                    <span className={styles.overlay}>
                      <span className={styles.meta}>
                        <span className={styles.category}>
                          {project.category}
                        </span>
                        <span className={styles.title}>{project.name}</span>
                      </span>
                      <span className={styles.expand} aria-hidden="true">
                        ↗
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className={styles.footerBar}>
        <p>
          Found a design you like? <strong>Compare your options.</strong>
        </p>
        <a href="#packages" className={styles.secondaryLink}>
          Compare Packages <span aria-hidden="true">→</span>
        </a>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.modal}
        onCancel={closeProject}
        onClick={handleBackdropClick}
        aria-labelledby="portfolio-modal-title"
      >
        {activeProject && (
          <div className={styles.modalInner}>
            <div className={styles.modalHeader}>
              <div>
                <p className={styles.modalCategory}>{activeProject.category}</p>
                <h3 id="portfolio-modal-title">{activeProject.name}</h3>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={closeProject}
                aria-label="Close preview"
              >
                ×
              </button>
            </div>
            <div
              className={`${styles.modalMedia} ${
                activeProject.reference
                  ? styles.referenceImage
                  : activeProject.studio
                    ? styles.modalStudio
                    : ""
              }`}
            >
              <img
                src={activeProject.image}
                alt={`${activeProject.name} full preview`}
              />
            </div>
            <p className={styles.modalDesc}>{activeProject.description}</p>
            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.cta}
                onClick={handleQuoteClick}
              >
                Request Similar Project <span aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className={styles.ghostBtn}
                onClick={closeProject}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
