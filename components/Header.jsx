import agency from "./AgencySections.module.css";
export default function Header() {
  return (
    <header
      className="site-header is-desktop wp-block-ds-blocks-dst-navigation"
      data-sticky="fixed"
    >
      <div className="site-header__top wp-block-ds-blocks-dst-navigation-top wp-block-hidden-mobile wp-block-hidden-tablet">
        <div className="site-header__row container">
          <div className="site-header__col -left wp-block-ds-blocks-dst-navigation-content">
            <a className={agency.logoOffer} href="#digital-services">
              Need a logo? Explore design services &rarr;
            </a>
          </div>
          <div className="site-header__col -right wp-block-ds-blocks-dst-navigation-content">
            <div
              className="nav-main__wrap nav-main__wrap-desktop-collapse js-d-burger-wrap wp-block-ds-blocks-dst-navigation-menu"
              id="desktopnav"
            >
              <nav
                aria-label="Main Navigation"
                className="nav-main"
                role="navigation"
              >
                <ul className="nav-main__links" id="menu-secondary-header-menu">
                  <li
                    className="menu-item menu-item-type-post_type menu-item-object-page menu-item-44590"
                    id="menu-item-44590"
                  >
                    <a href="https://www.digitalsilk.com/aihub/">{"AI Hub"}</a>
                  </li>
                  <li
                    className="menu-item menu-item-type-post_type menu-item-object-page menu-item-39945"
                    id="menu-item-39945"
                  >
                    <a href="#about">{"About"}</a>
                  </li>
                  <li
                    className="menu-item menu-item-type-post_type menu-item-object-page menu-item-39946"
                    id="menu-item-39946"
                  >
                    <a href="https://www.digitalsilk.com/press/">
                      {"In The Media"}
                    </a>
                  </li>
                  <li
                    className="menu-item menu-item-type-post_type menu-item-object-page menu-item-39947"
                    id="menu-item-39947"
                  >
                    <a href="https://www.digitalsilk.com/digital-trends/">
                      {"Digital Trends"}
                    </a>
                  </li>
                  <li
                    className="menu-item menu-item-type-post_type menu-item-object-page menu-item-39948"
                    id="menu-item-39948"
                  >
                    <a href="https://www.digitalsilk.com/digital-silk-reviews/">
                      {"Reviews"}
                    </a>
                  </li>
                  <li
                    className="menu-item menu-item-type-post_type menu-item-object-page menu-item-39949"
                    id="menu-item-39949"
                  >
                    <a href="#contact">{"Contact"}</a>
                  </li>
                  <li
                    className="menu-item menu-item-type-custom menu-item-object-custom menu-item-47901"
                    id="menu-item-47901"
                  >
                    <a href="tel:8002069413">{"(800) 206-9413"}</a>
                  </li>
                </ul>{" "}
              </nav>
            </div>
          </div>
        </div>
      </div>
      <div className="site-header__main wp-block-ds-blocks-dst-navigation-main wp-block-hidden-mobile wp-block-hidden-tablet">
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
                aria-label="Digital Silk Home Page"
                className="site-header__logo skip-lazy"
                data-skip-lazy="1"
                href="/"
              >
                <img
                  alt="Digital Silk logo"
                  className="icon icon-474 -img-format skip-lazy"
                  data-skip-lazy="1"
                  decoding="async"
                  fetchPriority="auto"
                  height="30"
                  loading="eager"
                  src="/assets/images/2026/03/logo.svg"
                  width="30"
                />{" "}
                <div className="logo" style={{ width: "290px" }}>
                  <div className="hover">
                    <div />
                    <div />
                    <svg
                      height="29px"
                      viewBox="0 0 24.82 28.42"
                      width="25px"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M19.56,2.72c-1.32-.97-2.89-1.67-4.65-2.11-1.75-.44-4.12-.61-7.19-.61H0v28.42h8.25c2.98,0,5.35-.18,6.93-.61,1.58-.44,2.98-1.05,4.3-2.02,1.75-1.23,3.07-2.89,3.95-4.82.97-2.02,1.4-4.21,1.4-6.75s-.44-4.74-1.32-6.67c-.88-1.93-2.19-3.51-3.95-4.82ZM16.4,21.14c-1.4,1.49-3.77,2.19-6.93,2.19h-3.42V5.09h3.42c3.16,0,5.44.7,6.93,2.19,1.49,1.49,2.19,3.77,2.19,6.93s-.7,5.44-2.19,6.93Z"
                        fill="#1b398f"
                      />
                    </svg>
                  </div>
                  <div className="hover">
                    <div />
                    <div />
                    <svg
                      height="29px"
                      viewBox="0 0 6.05 28.42"
                      width="6px"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect fill="#1b398f" height="28.42" width="6.05" />
                    </svg>
                  </div>
                  <div className="hover">
                    <div />
                    <div />
                    <svg
                      height="29px"
                      viewBox="0 0 27 28.42"
                      width="27px"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12.79,13.46l4.01,4.68h4.1v.33c0,1.42-.59,2.59-1.76,3.51-1.17.92-2.67,1.34-4.6,1.34-2.59,0-4.68-.84-6.27-2.51-1.59-1.67-2.42-3.85-2.42-6.6s.84-5.02,2.42-6.69c1.59-1.67,3.76-2.51,6.44-2.51,1.42,0,2.67.33,3.76.84,1.09.5,2.17,1.42,3.09,2.67l3.93-2.93c-1.42-1.84-3.09-3.26-4.93-4.18-1.84-.92-3.93-1.42-6.1-1.42-4.18,0-7.61,1.34-10.37,4.01C1.34,6.69,0,10.11,0,14.21s1.34,7.52,4.1,10.2c2.67,2.67,6.19,4.01,10.37,4.01,3.68,0,6.69-1.25,9.03-3.76,2.34-2.51,3.51-5.77,3.51-9.86v-.84c-.08-.17-.08-.33-.08-.5h-14.13Z"
                        fill="#1b398f"
                      />
                    </svg>
                  </div>
                  <div className="hover">
                    <div />
                    <div />
                    <svg
                      height="29px"
                      viewBox="0 0 6.05 28.42"
                      width="6px"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect fill="#1b398f" height="28.42" width="6.05" />
                    </svg>
                  </div>
                  <div className="hover">
                    <div />
                    <div />
                    <svg
                      height="29px"
                      viewBox="0 0 22.63 28.42"
                      width="23px"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <polygon
                        fill="#1b398f"
                        points="22.63 0 0 0 0 5.18 7.02 5.18 7.02 28.42 13.07 28.42 13.07 5.18 20.7 5.18 22.63 0"
                      />
                    </svg>
                  </div>
                  <div className="hover">
                    <div />
                    <div />
                    <svg
                      height="29px"
                      viewBox="0 0 28.77 28.42"
                      width="29px"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M10.79,0L0,28.42h6.49S13.95,5.53,14.12,4.56c.18.97,3.95,12.98,3.95,12.98h-5.26l9.04,10.79h6.93L17.72,0h-6.93Z"
                        fill="#1b398f"
                      />
                    </svg>
                  </div>
                  <div className="hover">
                    <div />
                    <div />
                    <svg
                      height="29px"
                      viewBox="0 0 17.28 28.42"
                      width="18px"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <polygon
                        fill="#1b398f"
                        points="12.89 23.25 6.05 23.25 6.05 0 0 0 0 28.42 17.28 28.42 12.89 23.25"
                      />
                    </svg>
                  </div>
                  <div className="hover">
                    <div />
                    <div />
                    <svg
                      height="29px"
                      viewBox="0 0 18.03 28.42"
                      width="18px"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M11.22,11.97c-.33-.17-.75-.33-1.25-.58-2.74-1.16-4.16-2.49-4.16-3.91,0-.91.33-1.66,1.08-2.24.66-.58,1.58-.83,2.74-.83.91,0,1.74.17,2.41.58.67.42,1.25,1,1.58,1.75l3.41-3.24c-.91-1.25-1.99-2.08-3.16-2.66-1.16-.58-2.58-.83-4.24-.83-2.83,0-5.07.75-6.81,2.16C1.08,3.57.17,5.4.17,7.65c0,1.66.42,2.99,1.33,4.16.91,1.16,2.58,2.41,4.9,3.57l1.99,1c2.58,1.25,3.91,2.49,3.91,3.82,0,1.08-.42,1.91-1.16,2.58-.75.66-1.83,1-3.24,1-1.08,0-2.16-.25-2.99-.83-.91-.58-1.58-1.33-1.91-2.33l-2.99.08,6.4,7.56c.66.08,1.33.17,2.08.17,2.91,0,5.24-.75,6.98-2.24,1.74-1.5,2.58-3.49,2.58-6.07-.08-1.75-.67-3.24-1.75-4.57-1.08-1.33-2.82-2.49-5.07-3.57Z"
                        fill="#1b398f"
                      />
                    </svg>
                  </div>
                  <div className="hover">
                    <div />
                    <div />
                    <svg
                      height="29px"
                      viewBox="0 0 6.05 28.42"
                      width="6px"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect fill="#1b398f" height="28.42" width="6.05" />
                    </svg>
                  </div>
                  <div className="hover">
                    <div />
                    <div />
                    <svg
                      height="29px"
                      viewBox="0 0 17.28 28.42"
                      width="17px"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <polygon
                        fill="#1b398f"
                        points="12.89 23.25 6.05 23.25 6.05 0 0 0 0 28.42 17.28 28.42 12.89 23.25"
                      />
                    </svg>
                  </div>
                  <div className="hover">
                    <div />
                    <div />
                    <svg
                      height="29px"
                      viewBox="0 0 22.98 28.42"
                      width="23px"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <polygon
                        fill="#1b398f"
                        points="12.46 12.98 22.63 0 15.61 0 6.14 12.89 6.14 0 0 0 0 15.53 6.14 22.72 6.14 13.51 15.7 28.42 22.98 28.42 12.46 12.98"
                      />
                    </svg>
                  </div>
                </div>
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
                  <li
                    className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-51111"
                    id="menu-item-51111"
                  >
                    <div className="plain-menu-item-wrap">
                      <div className="plain-menu-item">{"Our work"}</div>
                    </div>
                    <ul className="sub-menu">
                      <li
                        className="menu-item menu-item-type-post_type menu-item-object-page menu-item-51112"
                        id="menu-item-51112"
                      >
                        <a href="https://www.digitalsilk.com/web-design-portfolio/">
                          {"Portfolio"}
                        </a>
                      </li>
                      <li
                        className="menu-item menu-item-type-post_type menu-item-object-page menu-item-39663"
                        id="menu-item-39663"
                      >
                        <a href="https://www.digitalsilk.com/case-studies/">
                          {"Case Studies"}
                        </a>
                      </li>
                      <li
                        className="menu-item menu-item-type-post_type menu-item-object-page menu-item-51113"
                        id="menu-item-51113"
                      >
                        <a href="https://www.digitalsilk.com/video-case-studies/">
                          {"Project Videos"}
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li
                    className="menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children menu-item-39662"
                    id="menu-item-39662"
                  >
                    <a href="https://www.digitalsilk.com/branding-agency/">
                      {"Branding"}
                    </a>
                    <ul className="sub-menu">
                      <li
                        className="menu-item menu-item-type-post_type menu-item-object-megamenu menu-item-39941"
                        id="menu-item-39941"
                      >
                        {" "}
                        <div className="megamenu">
                          <div className="dst-cards cards-feature3 container-fluid px-0 wp-block-ds-blocks-c-cards">
                            <div
                              className="dst-cards__grid text-center media-contain media-cover-mobile r-none r-16x9-mobile media-bg align-bottom has-hover"
                              style={{
                                "--l-block__col": "4",
                                "--l-block__col-tablet": "1",
                                "--l-block__padding-block": "1rem",
                                "--l-block__padding-inline": "1rem",
                                "--c-block__gap": "1.5rem",
                                "--c-block__title-fs":
                                  "var(--dst--base-text-size)",
                                "--c-block__text-lc": "4",
                                "--c-block__tagline-fs":
                                  "var(--dst--tagline-fs)",
                                "--c-block__tagline-fsM":
                                  "var(--dst--tagline-fsM)",
                                "--c-block__tagline-fw":
                                  "var(--dst--tagline-fw)",
                                "--c-block__tagline-ls":
                                  "var(--dst--tagline-ls)",
                                "--c-block__tagline-tt":
                                  "var(--dst--tagline-tt)",
                                "--c-block__tagline-color":
                                  "var(--dst--base-heading-color)",
                              }}
                            >
                              <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                                <article className="c-block dst-card">
                                  <a
                                    aria-label="Brand Strategy"
                                    className="c-block__link"
                                    href="https://www.digitalsilk.com/branding-agency/branding-strategy/"
                                  >
                                    <div className="c-block__media" style={{}}>
                                      <figure className="c-media c-media__primary">
                                        <img
                                          alt=""
                                          className="c-media__src ewww_webp"
                                          decoding="async"
                                          fetchPriority="auto"
                                          height="220"
                                          loading="eager"
                                          src="/assets/images/2026/09/branding_brand-strategy.png.webp"
                                          width="400"
                                        />{" "}
                                      </figure>
                                    </div>
                                    <div className="c-block__body">
                                      <div className="c-block__title">
                                        {"Brand "}
                                        <br />
                                        {"Strategy"}
                                      </div>
                                    </div>
                                  </a>
                                </article>
                              </div>
                              <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                                <article className="c-block dst-card">
                                  <a
                                    aria-label="Brand Identity"
                                    className="c-block__link"
                                    href="https://www.digitalsilk.com/branding-agency/brand-identity/"
                                  >
                                    <div className="c-block__media" style={{}}>
                                      <figure className="c-media c-media__primary">
                                        <img
                                          alt=""
                                          className="c-media__src ewww_webp"
                                          decoding="async"
                                          fetchPriority="auto"
                                          height="242"
                                          loading="eager"
                                          src="/assets/images/2026/09/branding_brand-identity.png.webp"
                                          width="353"
                                        />{" "}
                                      </figure>
                                    </div>
                                    <div className="c-block__body">
                                      <div className="c-block__title">
                                        {"Brand "}
                                        <br />
                                        {"Identity"}
                                      </div>
                                    </div>
                                  </a>
                                </article>
                              </div>
                              <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                                <article className="c-block dst-card">
                                  <a
                                    aria-label="Logo Design"
                                    className="c-block__link"
                                    href="https://www.digitalsilk.com/logo-design/"
                                  >
                                    <div className="c-block__media" style={{}}>
                                      <figure className="c-media c-media__primary">
                                        <img
                                          alt=""
                                          className="c-media__src ewww_webp"
                                          decoding="async"
                                          fetchPriority="auto"
                                          height="234"
                                          loading="eager"
                                          src="/assets/images/2026/09/branding_logo-design.png.webp"
                                          width="400"
                                        />{" "}
                                      </figure>
                                    </div>
                                    <div className="c-block__body">
                                      <div className="c-block__title">
                                        {"Custom "}
                                        <br />
                                        {"Logo Design"}
                                      </div>
                                    </div>
                                  </a>
                                </article>
                              </div>
                              <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                                <article className="c-block dst-card">
                                  <a
                                    aria-label="Rebrand Solutions"
                                    className="c-block__link"
                                    href="https://www.digitalsilk.com/branding-agency/rebranding/"
                                  >
                                    <div className="c-block__media" style={{}}>
                                      <figure className="c-media c-media__primary">
                                        <img
                                          alt=""
                                          className="c-media__src ewww_webp"
                                          decoding="async"
                                          fetchPriority="auto"
                                          height="236"
                                          loading="eager"
                                          src="/assets/images/2026/09/branding_rebrand-solutions.png.webp"
                                          width="400"
                                        />{" "}
                                      </figure>
                                    </div>
                                    <div className="c-block__body">
                                      <div className="c-block__title">
                                        {"Rebranding "}
                                        <br />
                                        {"Solutions"}
                                      </div>
                                    </div>
                                  </a>
                                </article>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </li>
                  <li
                    className="menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children menu-item-39665"
                    id="menu-item-39665"
                  >
                    <a href="https://www.digitalsilk.com/web-design/">
                      {"Web Design"}
                    </a>
                    <ul className="sub-menu">
                      <li
                        className="menu-item menu-item-type-post_type menu-item-object-megamenu menu-item-39942"
                        id="menu-item-39942"
                      >
                        {" "}
                        <div className="megamenu">
                          <div className="dst-cards cards-feature3 container-fluid px-0 wp-block-ds-blocks-c-cards">
                            <div
                              className="dst-cards__grid text-center media-contain media-cover-mobile r-none r-16x9-mobile media-bg align-bottom has-hover"
                              style={{
                                "--l-block__col": "4",
                                "--l-block__col-tablet": "1",
                                "--l-block__padding-block": "1rem",
                                "--l-block__padding-inline": "1rem",
                                "--c-block__gap": "1.5rem",
                                "--c-block__title-fs":
                                  "var(--dst--base-text-size)",
                                "--c-block__text-lc": "4",
                                "--c-block__tagline-fs":
                                  "var(--dst--tagline-fs)",
                                "--c-block__tagline-fsM":
                                  "var(--dst--tagline-fsM)",
                                "--c-block__tagline-fw":
                                  "var(--dst--tagline-fw)",
                                "--c-block__tagline-ls":
                                  "var(--dst--tagline-ls)",
                                "--c-block__tagline-tt":
                                  "var(--dst--tagline-tt)",
                                "--c-block__tagline-color":
                                  "var(--dst--base-heading-color)",
                              }}
                            >
                              <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                                <article className="c-block dst-card">
                                  <a
                                    aria-label="Custom Web Design"
                                    className="c-block__link"
                                    href="https://www.digitalsilk.com/web-design/custom-website-design/"
                                  >
                                    <div className="c-block__media" style={{}}>
                                      <figure className="c-media c-media__primary">
                                        <img
                                          alt=""
                                          className="c-media__src ewww_webp"
                                          decoding="async"
                                          fetchPriority="auto"
                                          height="233"
                                          loading="eager"
                                          src="/assets/images/2026/09/web-design_custom.png.webp"
                                          width="400"
                                        />{" "}
                                      </figure>
                                    </div>
                                    <div className="c-block__body">
                                      <div className="c-block__title">
                                        {"Custom Web "}
                                        <br />
                                        {"Design"}
                                      </div>
                                    </div>
                                  </a>
                                </article>
                              </div>
                              <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                                <article className="c-block dst-card">
                                  <a
                                    aria-label="Web  Development"
                                    className="c-block__link"
                                    href="https://www.digitalsilk.com/web-development/"
                                  >
                                    <div className="c-block__media" style={{}}>
                                      <figure className="c-media c-media__primary">
                                        <img
                                          alt=""
                                          className="c-media__src ewww_webp"
                                          decoding="async"
                                          fetchPriority="auto"
                                          height="233"
                                          loading="eager"
                                          src="/assets/images/2026/09/web-design_web-development.png.webp"
                                          width="400"
                                        />{" "}
                                      </figure>
                                    </div>
                                    <div className="c-block__body">
                                      <div className="c-block__title">
                                        {"Web "}
                                        <br />
                                        {"Development"}
                                      </div>
                                    </div>
                                  </a>
                                </article>
                              </div>
                              <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                                <article className="c-block dst-card">
                                  <a
                                    aria-label="eCommerce Web Design"
                                    className="c-block__link"
                                    href="https://www.digitalsilk.com/ecommerce/"
                                  >
                                    <div className="c-block__media" style={{}}>
                                      <figure className="c-media c-media__primary">
                                        <img
                                          alt=""
                                          className="c-media__src ewww_webp"
                                          decoding="async"
                                          fetchPriority="auto"
                                          height="266"
                                          loading="eager"
                                          src="/assets/images/2026/09/web-design_ecommerce.png.webp"
                                          width="400"
                                        />{" "}
                                      </figure>
                                    </div>
                                    <div className="c-block__body">
                                      <div className="c-block__title">
                                        {"eCommerce "}
                                        <br />
                                        {"Web Design"}
                                      </div>
                                    </div>
                                  </a>
                                </article>
                              </div>
                              <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                                <article className="c-block dst-card">
                                  <a
                                    aria-label={"Before & After Designs"}
                                    className="c-block__link"
                                    href="https://www.digitalsilk.com/before-after/"
                                  >
                                    <div className="c-block__media" style={{}}>
                                      <figure className="c-media c-media__primary">
                                        <img
                                          alt=""
                                          className="c-media__src ewww_webp"
                                          decoding="async"
                                          fetchPriority="auto"
                                          height="270"
                                          loading="eager"
                                          src="/assets/images/2026/09/web-design_beforeandafter.png.webp"
                                          width="368"
                                        />{" "}
                                      </figure>
                                    </div>
                                    <div className="c-block__body">
                                      <div className="c-block__title">
                                        {"Before & "}
                                        <br />
                                        {"After Designs"}
                                      </div>
                                    </div>
                                  </a>
                                </article>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </li>
                  <li
                    className="menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children menu-item-39664"
                    id="menu-item-39664"
                  >
                    <a href="https://www.digitalsilk.com/digital-marketing/">
                      {"Digital Marketing"}
                    </a>
                    <ul className="sub-menu">
                      <li
                        className="menu-item menu-item-type-post_type menu-item-object-megamenu menu-item-39943"
                        id="menu-item-39943"
                      >
                        {" "}
                        <div className="megamenu">
                          <div className="dst-cards cards-feature3 container-fluid px-0 wp-block-ds-blocks-c-cards">
                            <div
                              className="dst-cards__grid text-center media-contain media-cover-mobile r-none r-16x9-mobile media-bg align-bottom has-hover"
                              style={{
                                "--l-block__col": "5",
                                "--l-block__col-tablet": "1",
                                "--l-block__padding-block": "1rem",
                                "--l-block__padding-inline": "1rem",
                                "--c-block__gap": "1.5rem",
                                "--c-block__title-fs":
                                  "var(--dst--base-text-size)",
                                "--c-block__text-lc": "4",
                                "--c-block__tagline-fs":
                                  "var(--dst--tagline-fs)",
                                "--c-block__tagline-fsM":
                                  "var(--dst--tagline-fsM)",
                                "--c-block__tagline-fw":
                                  "var(--dst--tagline-fw)",
                                "--c-block__tagline-ls":
                                  "var(--dst--tagline-ls)",
                                "--c-block__tagline-tt":
                                  "var(--dst--tagline-tt)",
                                "--c-block__tagline-color":
                                  "var(--dst--base-heading-color)",
                              }}
                            >
                              <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                                <article className="c-block dst-card">
                                  <a
                                    aria-label={"SEO & AI Optimization"}
                                    className="c-block__link"
                                    href="https://www.digitalsilk.com/digital-marketing/seo/"
                                  >
                                    <div className="c-block__media" style={{}}>
                                      <figure className="c-media c-media__primary">
                                        <img
                                          alt=""
                                          className="c-media__src ewww_webp"
                                          decoding="async"
                                          fetchPriority="auto"
                                          height="234"
                                          loading="eager"
                                          src="/assets/images/2026/09/digital-marketing_seo.png.webp"
                                          width="400"
                                        />{" "}
                                      </figure>
                                    </div>
                                    <div className="c-block__body">
                                      <div className="c-block__title">
                                        {"SEO & AI "}
                                        <br />
                                        {"Optimization"}
                                      </div>
                                    </div>
                                  </a>
                                </article>
                              </div>
                              <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                                <article className="c-block dst-card">
                                  <a
                                    aria-label="PPC Management"
                                    className="c-block__link"
                                    href="https://www.digitalsilk.com/digital-marketing/ppc-management-services/"
                                  >
                                    <div className="c-block__media" style={{}}>
                                      <figure className="c-media c-media__primary">
                                        <img
                                          alt=""
                                          className="c-media__src ewww_webp"
                                          decoding="async"
                                          fetchPriority="auto"
                                          height="233"
                                          loading="eager"
                                          src="/assets/images/2026/09/digital-marketing_ppc.png.webp"
                                          width="400"
                                        />{" "}
                                      </figure>
                                    </div>
                                    <div className="c-block__body">
                                      <div className="c-block__title">
                                        <strong>{"PPC "}</strong> <br />
                                        <strong>{"Management"}</strong>
                                      </div>
                                    </div>
                                  </a>
                                </article>
                              </div>
                              <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                                <article className="c-block dst-card">
                                  <a
                                    aria-label="Email Marketing"
                                    className="c-block__link"
                                    href="https://www.digitalsilk.com/digital-marketing/email-marketing/"
                                  >
                                    <div className="c-block__media" style={{}}>
                                      <figure className="c-media c-media__primary">
                                        <img
                                          alt=""
                                          className="c-media__src ewww_webp"
                                          decoding="async"
                                          fetchPriority="auto"
                                          height="234"
                                          loading="eager"
                                          src="/assets/images/2026/09/digital-marketing_email.png.webp"
                                          width="400"
                                        />{" "}
                                      </figure>
                                    </div>
                                    <div className="c-block__body">
                                      <div className="c-block__title">
                                        <strong>{"Email "}</strong> <br />
                                        <strong>{"Marketing"}</strong>
                                      </div>
                                    </div>
                                  </a>
                                </article>
                              </div>
                              <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                                <article className="c-block dst-card">
                                  <a
                                    aria-label="Social Media Marketing"
                                    className="c-block__link"
                                    href="https://www.digitalsilk.com/digital-marketing/social-media-marketing/"
                                  >
                                    <div className="c-block__media" style={{}}>
                                      <figure className="c-media c-media__primary">
                                        <img
                                          alt=""
                                          className="c-media__src ewww_webp"
                                          decoding="async"
                                          fetchPriority="auto"
                                          height="234"
                                          loading="eager"
                                          src="/assets/images/2026/09/digital-marketing_social-media.png.webp"
                                          width="400"
                                        />{" "}
                                      </figure>
                                    </div>
                                    <div className="c-block__body">
                                      <div className="c-block__title">
                                        <strong>{"Social Media "}</strong>{" "}
                                        <br />
                                        <strong>{"Marketing"}</strong>
                                      </div>
                                    </div>
                                  </a>
                                </article>
                              </div>
                              <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                                <article className="c-block dst-card">
                                  <a
                                    aria-label="Digital Marketing Consultation"
                                    className="c-block__link"
                                    href="https://www.digitalsilk.com/consulting-services/digital-marketing-consultant/"
                                  >
                                    <div className="c-block__media" style={{}}>
                                      <figure className="c-media c-media__primary">
                                        <img
                                          alt=""
                                          className="c-media__src ewww_webp"
                                          decoding="async"
                                          fetchPriority="auto"
                                          height="232"
                                          loading="eager"
                                          src="/assets/images/2026/09/digital-marketing_consultation.png.webp"
                                          width="400"
                                        />{" "}
                                      </figure>
                                    </div>
                                    <div className="c-block__body">
                                      <div className="c-block__title">
                                        <strong>{"Digital Marketing "}</strong>{" "}
                                        <br />
                                        <strong>{"Consultation"}</strong>
                                      </div>
                                    </div>
                                  </a>
                                </article>
                              </div>
                            </div>
                          </div>
                          <p className="wp-block-paragraph" />
                        </div>
                      </li>
                    </ul>
                  </li>
                  <li
                    className="menu-item menu-item-type-post_type menu-item-object-page menu-item-39667"
                    id="menu-item-39667"
                  >
                    <a href="https://www.digitalsilk.com/companies-served/">
                      {"Clients"}
                    </a>
                  </li>
                </ul>{" "}
              </nav>
            </div>
            <a
              className="c-btn button-alt1 -small"
              href="#quote"
              title="Work With Us"
            >
              <span className="c-btn__txt">{"Work With Us"}</span>
              <span aria-hidden="true" className="c-btn__decor" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
