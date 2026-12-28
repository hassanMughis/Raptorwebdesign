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
              src="/assets/images/2026/09/portfolio-reel.mp4"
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
                          <span>
                            Web Design <b className={styles.amp}>&amp;</b>
                          </span>{" "}
                          <span>Digital Marketing</span>{" "}
                          <span className={styles.highlight}>
                            Built Around Your Business
                          </span>
                          <em>
                            For <strong>Startups</strong> | For{" "}
                            <strong>Small Businesses</strong> | For{" "}
                            <strong>Established Brands</strong>
                          </em>
                        </h1>
                        <p>
                          From your first brand identity to your next digital
                          expansion, Raptor Web Design brings design,
                          technology, and marketing together to move your
                          business forward.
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
