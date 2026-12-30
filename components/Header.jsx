import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import styles from "./Header.module.css";
import agency from "./AgencySections.module.css";
const utility = [
  ["AI Hub", "/aihub"],
  ["About", "/about"],
  ["In The Media", "/press"],
  ["Digital Trends", "/digital-trends"],
  ["Reviews", "/reviews"],
  ["Contact", "/contact"],
];

const primary = [
  ["Our Work", "/web-design-portfolio", [
    ["Portfolio", "/web-design-portfolio"],
    ["Case Studies", "/case-studies"],
    ["Project Videos", "/video-case-studies"],
  ]],
  ["Branding", "/branding-agency", [
    ["Brand Strategy", "/branding-agency/branding-strategy", "branding_brand-strategy"],
    ["Brand Identity", "/branding-agency/brand-identity", "branding_brand-identity"],
    ["Custom Logo Design", "/logo-design", "branding_logo-design"],
    ["Rebranding Solutions", "/branding-agency/rebranding", "branding_rebrand-solutions"],
  ]],
  ["Web Design", "/web-design", [
    ["Custom Web Design", "/web-design/custom-website-design", "web-design_custom"],
    ["Web Development", "/web-development", "web-design_web-development"],
    ["eCommerce Web Design", "/ecommerce", "web-design_ecommerce"],
    ["Before & After Designs", "/before-after", "web-design_beforeandafter"],
  ]],
  ["Digital Marketing", "/digital-marketing", [
    ["SEO & AI Optimization", "/digital-marketing/seo", "digital-marketing_seo"],
    ["PPC Management", "/digital-marketing/ppc-management-services", "digital-marketing_ppc"],
    ["Email Marketing", "/digital-marketing/email-marketing", "digital-marketing_email"],
    ["Social Media Marketing", "/digital-marketing/social-media-marketing", "digital-marketing_social-media"],
    ["Digital Marketing Consultation", "/consulting-services/digital-marketing-consultant", "digital-marketing_consultation"],
  ]],
  ["Clients", "/companies-served"],
];

function MenuItems({ items }) {
  const { asPath } = useRouter();
  const path = asPath.split(/[?#]/)[0];
  const [open, setOpen] = useState(null);
  const closeTimer = useRef(null);
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  function showMenu(href) {
    clearTimeout(closeTimer.current);
    setOpen(href);
  }

  return items.map(([label, href, children]) => {
    const mega = Boolean(children?.[0][2]);
    const active = path === href || children?.some(([, url]) => path === url);
    const expanded = open === href;
    const id = "links-" + href.slice(1);
    return (
      <li key={href} className={children ? "menu-item " + styles.group : "menu-item"}
        data-mega={mega} data-active={!!active} data-open={expanded}
        onFocus={event => {
          if (event.target === event.currentTarget.firstElementChild && !expanded) showMenu(null);
        }}
        onMouseEnter={() => {
          if (children && window.matchMedia("(width > 1112px) and (hover:hover)").matches) showMenu(href);
        }}
        onMouseLeave={() => {
          if (children && window.matchMedia("(width > 1112px) and (hover:hover)").matches) {
            // Allow the pointer to cross the gap between adjacent links.
            clearTimeout(closeTimer.current);
            closeTimer.current = setTimeout(() => setOpen(null), 110);
          }
        }}
        onBlur={event => {
          if (expanded && !event.currentTarget.parentElement.contains(event.relatedTarget)) showMenu(null);
        }}
        onKeyDown={event => {
          if (event.key === "Escape" && expanded) {
            event.currentTarget.querySelector("button").focus();
            showMenu(null);
          }
        }}>
        <a href={href}>{label}</a>
        {children && <>
          <button className={styles.toggle} type="button" aria-controls={id}
            aria-label={label + " submenu"} aria-expanded={expanded}
            onClick={event => {
              event.stopPropagation();
              const hover = event.detail && window.matchMedia("(width > 1112px) and (hover:hover)").matches;
              showMenu(expanded && !hover ? null : href);
            }} />
          <ul id={id} className={styles.dropdown + " " + (mega ? styles.mega : styles.work)} inert={!expanded} aria-hidden={!expanded}>
            {children.map(([text, url, image]) => (
              <li key={url}>
                <a href={url}>
                  {image && <img src={"/assets/images/2026/09/" + image + ".png.webp"} alt="" />}
                  <span>{text}</span>
                </a>
              </li>
            ))}
          </ul>
        </>}
      </li>
    );
  });
}

export default function Header() {
  return (
    <header
      className="site-header is-desktop wp-block-ds-blocks-dst-navigation"
      data-sticky="fixed"
    >
      <div className="site-header__top wp-block-ds-blocks-dst-navigation-top wp-block-hidden-mobile wp-block-hidden-tablet">
        <div className="site-header__row container">
          <div
            className={`site-header__col -left wp-block-ds-blocks-dst-navigation-content ${agency.offerColumn}`}
          >
            <a className={agency.logoOffer} href="/logo-design">
              Need a logo? Explore design services &rarr;
            </a>
          </div>
          <div className="site-header__col -right wp-block-ds-blocks-dst-navigation-content">
            <div
              className="nav-main__wrap nav-main__wrap-desktop-collapse js-d-burger-wrap wp-block-ds-blocks-dst-navigation-menu"
              id="secondarynav"
            >
              <nav
                aria-label="Company"
                className="nav-main"
                role="navigation"
              >
                <ul className="nav-main__links" id="menu-secondary-header-menu">
                  <MenuItems items={utility} />
                </ul>{" "}
              </nav>
            </div>
          </div>
        </div>
      </div>
      <div className="site-header__main wp-block-ds-blocks-dst-navigation-main wp-block-hidden-mobile wp-block-hidden-tablet">
        <div className={styles.backdrop} aria-hidden="true" />
        <div className="site-header__row container">
          <div className="site-header__col -left wp-block-ds-blocks-dst-navigation-content">
            <div
              className="site-header__widget wp-block-ds-blocks-dst-navigation-logo"
              style={{
                "--dst--header-logo-width": "25rem",
                "--dst--header-logo-height": "4rem",
              }}
            >
              <a
                aria-label="Raptorwebdesign home"
                className="site-header__logo skip-lazy"
                data-skip-lazy="1"
                href="/"
              >
                <img
                  src="/assets/brand/raptor.svg"
                  alt="Raptorwebdesign"
                  width="564"
                  height="180"
                  fetchPriority="high"
                  style={{
                    display: "block",
                    width: "auto",
                    height: "clamp(30px, 3vw, 44px)",
                    maxHeight: "none",
                    filter: "none",
                    opacity: 1,
                    visibility: "visible",
                  }}
                />
              </a>
            </div>
          </div>
          <div className="site-header__col -center wp-block-ds-blocks-dst-navigation-content"></div>
          <div className="site-header__col -right wp-block-ds-blocks-dst-navigation-content">
            <button
              aria-controls="desktopnav"
              aria-expanded="false"
              aria-label="Menu"
              className="nav-main__mobile-btn burger-btn js-d-burger-toggle -desktop"
              type="button"
            >
              <span className="d-burger-icon">
                <span className="d-burger-line d-burger-line-1" />
                <span className="d-burger-line d-burger-line-2" />
                <span className="d-burger-line d-burger-line-3" />
              </span>
            </button>
            <div
              className="nav-main__wrap nav-main__wrap-desktop-collapse js-d-burger-wrap wp-block-ds-blocks-dst-navigation-menu"
              id="desktopnav"
            >
              <nav
                aria-label="Main Navigation"
                className="nav-main"
                role="navigation"
              >
                <ul className="nav-main__links" id="menu-primary-menu">
                  <MenuItems items={primary} />
                  <li className={styles.extra}>
                    <a href="/services">All Services</a>
                    <a href="/#packages">Packages</a>
                    <a href="/#portfolio">Featured Work</a>
                    <a href="/#process">Our Process</a>
                    {utility.map(([label, url]) => <a key={url} href={url}>{label}</a>)}
                    <a href="/request-a-proposal">Request a Proposal</a>
                  </li>
                </ul>{" "}
              </nav>
            </div>
            <a
              className="c-btn button-alt1 -small"
              href="/request-a-proposal"
              title="Request a Proposal"
            >
              <span className="c-btn__txt">{"Request a Proposal"}</span>
              <span aria-hidden="true" className="c-btn__decor" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
