import styles from "./Hero.module.css";
import ProposalForm from "./ProposalForm";
import ClientMarquee from "./ClientMarquee";

export default function Hero({ selectedPlan }) {
  return (
    <section
      className="dst-wrapper container-fluid px-0 gb-custom wp-block-ds-blocks-dst-wrapper"
      style={{ "--gb-custom": "0", "--gb-custom-mobile": "4rem" }}
    >
      <div className="c-bg">
        {" "}
        <div
          className="c-bg__item -item1 is-custom pos-top-right"
          style={{
            "--dst--bg-desktop-focal": "100% 38%",
            "--dst--bg-desktop-fixed": "scroll",
            "--dst--bg-desktop-size": "cover",
            "--dst--bg-desktop-width": "95%",
            "--dst--bg-desktop-height": "",
            "--dst--bg-mobile-width": "100%",
            "--dst--bg-mobile-height": "100%",
          }}
        >
          <video
            autoPlay
            className="c-bg__media -visible-desktop -hidden-mobile"
            data-ds-bg-media="(min-width: 769px)"
            data-ds-bg-poster="/assets/images/2026/12/hero-poster.jpg.webp"
            fetchPriority="high"
            height="905"
            loop
            muted
            playsInline
            preload="metadata"
            width="1600"
            poster="/assets/images/2026/12/hero-poster.jpg.webp"
          >
            <source
              media="(min-width: 769px)"
              src="/assets/images/2026/09/digitalsilk-portfolio-projects-video.mp4"
              type="video/mp4"
            />
          </video>{" "}
          <picture className="-visible-mobile -hidden-desktop">
            <source
              media="(max-width: 768px)"
              srcSet="/assets/images/2026/12/hero-mobile.jpg"
            />
            <img
              alt=""
              className="c-bg__media"
              decoding="async"
              fetchPriority="high"
              height="1179"
              src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
              width="650"
            />
          </picture>
        </div>
      </div>{" "}
      <div className="dst-wrapper__inner">
        <div className="dst-banner home-hero-v2 container-fluid wp-block-ds-blocks-dst-banner">
          <div
            className="dst-banner__container banner-layout px-0 has-header-height is-mobile-height-custom container-custom"
            style={{
              "--banner-inner-width": "100%",
              "--custom-height-mobile": "min(100svh, 650px)",
              "--content-width": "100%",
              "--content-horizontal-align-mobile": "flex-start",
              "--content-vertical-align": "center",
              "--content-vertical-align-tablet": "center",
              "--content-vertical-align-mobile": "flex-start",
            }}
          >
            <div className="dst-banner__inner">
              <div className="ds-columns container-fluid px-0">
                <div
                  className="ds-columns__inner"
                  style={{
                    "--ds-row-gap": "5rem",
                    "--ds-columns-count": "2",
                    "--grid-template-columns":
                      "var(--col1_desktop-fr, 1fr) var(--col2_desktop-fr, 1fr)",
                    "--col1_desktop-fr": "75rem",
                    "--col2_desktop-fr": "54rem",
                    "--grid-template-columns_tablet":
                      "var(--col1_tablet-fr, 1fr)",
                    "--grid-template-columns_mobile":
                      "var(--col1_mobile-fr, 1fr)",
                    "--ds-columns-count_mobile": "1",
                  }}
                >
                  <div className={`ds-row items-center ${styles.heroRow}`}>
                    <div className="ds-column">
                      <div className={styles.copy}>
                        <h1>
                          <span>Full Service Agency</span>{" "}
                          <span>Website Design</span>{" "}
                          <span>
                            <b className={styles.amp}>&amp;</b> Digital
                            Marketing
                          </span>
                          <em>
                            For <strong>Startups</strong>
                          </em>
                        </h1>
                        <p>
                          Web Design Torque helps startups build their brands,
                          launch custom websites and reach more customers
                          online.
                        </p>
                        <a className={styles.packages} href="#packages">
                          Top Packages
                          <svg
                            aria-hidden="true"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M3 12h17m-7-7 7 7-7 7" />
                          </svg>
                        </a>
                      </div>
                      <div
                        className="container px-0 gt-custom gb-s designrush-widget designrush-widget--variant-text-above-image designrush-widget--above-fold skip-lazy designrush-widget--anim wp-block-ds-blocks-designrush-widget"
                        style={{
                          "--gt-custom": "0",
                          "--gt-custom-mobile": "30px",
                          "--designrush-widget-columns-ratio": "max-content",
                          "--designrush-widget-column-max-width": "50%",
                        }}
                      >
                        <div className="designrush-widget__column designrush-widget__column--left">
                          <div
                            className="designrush-widget__icon-shell skip-lazy"
                            data-skip-lazy="1"
                          >
                            <svg
                              fill="none"
                              height="54"
                              viewBox="0 0 30 41"
                              width="54"
                              xmlns="http://www.w3.org/2000/svg"
                              xmlnsXlink="http://www.w3.org/1999/xlink"
                            >
                              <linearGradient
                                gradientUnits="userSpaceOnUse"
                                id="a"
                                x1="14.52"
                                x2="14.52"
                                y1="40.35"
                                y2="29.56"
                              >
                                <stop offset=".73" stopColor="#2af4ff" />
                                <stop offset=".88" stopColor="#2af4ff" />
                              </linearGradient>
                              <path
                                d="m14.43 30.09c-.09-.09-.09 0 0 0l-.44-.27-.09-.08-10.38-7.4s-.09 0-.09-.08l-.17-.18-.1-.09h-.16l-3-2.09 5.9.87c.26 0 .35.1.61.18.09 0 .26.09.26.09.27.08.36.17.53.26s.27.18.44.26c.09.1.27.18.27.27.08.09.17.09.26.17q.26.14.26.27c.27.26.44.53.7.7l4.67 6.6.09.09z"
                                fill="#2ad2ff"
                              />
                              <path
                                d="m14.43 40.3-.44-.71-.09-.09-13.81-19.62 2.99 2.12.53.36 10.38 7.39h.09l.35.26s.09 0 .09.09l.44-.35 13.98-9.86-14.07 19.71-.09.09z"
                                fill="url(#a)"
                              />
                              <path
                                d="m14.43 26.75-.44-.7-.09-.1-3.43-4.75 3.43.7h.09l.44.1.44-.1 3.34-.79-3.34 4.93v.09zm14.6-6.95-4.4.61-1.67.26a4.8 4.8 0 0 0 -3.34 2.03l-4.66 6.68-.09.1-.44.6.53-.52.09-.09-.62.62 11.88-8.45z"
                                fill="#2ad2ff"
                              />
                              <path
                                d="m16.63 5.9c0 3.87-6.69 5.89-6.69 10.02-.09.97.18 1.94.62 2.82 0 0-2.55-2.46-2.55-5.1s2.46-6.6 2.46-6.6c0 1.76.7 2.29 1.4 2.37h.1c.79 0 1.23-.61 1.23-1.5 0-.87-.97-1.75-.97-3.51 0-1.67 2.11-4.4 2.11-4.4a9 9 0 0 1 2.29 5.9"
                                fill="#2af4ff"
                              />
                              <path
                                d="m14.78 19.97a3.66 3.66 0 0 1 -3.7-3.7v-.08c0-4.49 6.25-4.93 6.25-11 .18.26 1.85 2.55 1.85 5.02 0 3.07-2.9 3.87-2.9 5.36 0 .62.26 1.06 1.14 1.06.09 0 .18 0 .26-.09a4.7 4.7 0 0 0 2.9-4.13c0 .08.89 7.56-5.8 7.56"
                                fill="#2af4ff"
                              />
                              <path
                                d="m17.51 16.63c.09 0 .18 0 .26-.09-.88.26-4.13 1.06-4.13-1.23 0-2.82 4.84-3.43 4.84-5.8 0-1.5-.35-3-1.15-4.32.18.26 1.85 2.55 1.85 5.02 0 3.07-2.9 3.87-2.9 5.36.09.62.44 1.06 1.23 1.06m-2.65-9.15c0 2.2-2.81 2.02-2.99 1.93h.27c.79 0 1.23-.61 1.23-1.5 0-.87-.97-1.75-.97-3.51 0-1.67 2.11-4.4 2.11-4.4a8 8 0 0 0 -1.14 3.6c0 2.03 1.5 2.2 1.5 3.88"
                                fill="#2ad2ff"
                              />
                            </svg>{" "}
                          </div>
                          <p className="designrush-widget__text designrush-widget__text--left">
                            <a
                              data-id="1483"
                              data-type="page"
                              href="https://www.digitalsilk.com/digital-silk-reviews/"
                            >
                              {"5 Star DesignRush Reviews"}
                            </a>
                          </p>
                          <div
                            aria-hidden="true"
                            className="designrush-widget__stars"
                          >
                            <span className="designrush-widget__star" />
                            <span className="designrush-widget__star" />
                            <span className="designrush-widget__star" />
                            <span className="designrush-widget__star" />
                            <span className="designrush-widget__star" />
                          </div>
                        </div>
                        <div className="designrush-widget__split" />
                        <div className="designrush-widget__column designrush-widget__column--right">
                          <div className="designrush-widget__right-layout">
                            <p className="designrush-widget__text designrush-widget__text--right">
                              <a href="https://www.digitalsilk.com/forbes-digital-silk/">
                                {"Best Digital Agency of 2025"}
                              </a>
                            </p>
                            <div
                              className="designrush-widget__badge-shell skip-lazy"
                              data-skip-lazy="1"
                            >
                              <img
                                alt="Digital Silk Recognized by Forbes"
                                className="designrush-widget__badge skip-lazy ewww_webp"
                                data-skip-lazy="1"
                                decoding="async"
                                height="30"
                                loading="eager"
                                src="/assets/images/2026/04/Forbes_logo-1.png.webp"
                                width="112"
                              />{" "}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      id="quote"
                      className={`ds-column c-form-steps ${styles.quoteCard}`}
                      style={{
                        scrollMarginTop: "110px",
                        "--col-padding": "3.2rem 6rem 3rem",
                        "--col-padding-tablet": "3rem",
                        "--col-padding-mobile": "3rem",
                      }}
                    >
                      <div className="container-fluid px-0 dst-heading text-left text-left-mobile is-style-colors-inverted lp-heading-reset wp-block-ds-blocks-c-heading">
                        <div
                          className="c-heading"
                          style={{
                            "--dst--pretitle-color": "#3b7bce",
                            "--dst--title-fs": "4rem",
                            "--dst--title-fsM": "3.99rem",
                            "--dst--subtitle-fs": "4rem",
                            "--dst--subtitle-fsM": "var(--dst--h3-fs)",
                            "--dst--subtitle-fw": "600",
                            "--dst--subtitle-color":
                              "var(--dst--secondary-color5)",
                          }}
                        >
                          <div className="c-heading__pre">
                            {"Tell us about your project"}
                          </div>
                          <div className="c-heading__title -h2">
                            {"Get a Free Quote"}
                          </div>
                        </div>
                      </div>
                      <ProposalForm selectedPlan={selectedPlan} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ClientMarquee />
      </div>
    </section>
  );
}
