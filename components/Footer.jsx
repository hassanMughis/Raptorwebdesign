export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div
        className="dst-wrapper container-fluid px-0 gt gb site-footer__inner wp-elements-1 wp-block-ds-blocks-dst-wrapper has-text-color has-secondary-1-color"
        data-viewport="true"
        data-viewport-effect="c-footer-animation"
        data-viewport-repeat="false"
      >
        <div
          className="c-bg"
          style={{
            "--dst--bg-layer":
              "radial-gradient(ellipse at 80% 50%, #201746, transparent 65%), linear-gradient(180deg, #09142f, #030717)",
          }}
        />
        <div className="dst-wrapper__inner">
          <div
            className="heading-splitting heading-anim-1 container gt gb dst-heading text-left text-center-mobile dst-heading-v2 items-center wp-block-ds-blocks-c-heading"
            data-viewport="true"
            data-viewport-effect="animate-headings"
            data-viewport-repeat="false"
            style={{ "--heading-ratio": "65%", "--heading-gap": "3rem" }}
          >
            <div
              className="c-heading"
              style={{
                "--dst--title-fs": "10rem",
                "--dst--title-fsM": "30px",
                "--dst--title-ls": "-0.03em",
                "--clamp-custom": "4.53074433657vw + 1.300970873786rem",
                "--dst--subtitle-lh": "1.6",
              }}
            >
              <div className="c-heading__title -h1">
                {"Let’s grow "}
                <strong>{"your brand"}</strong>
                {"."}
              </div>
            </div>
            <div className="c-heading__description is-wysiwyg desc-text-right">
              <div
                className="dst-button-group c-block__btn is-horizontal wp-block-ds-blocks-button-group"
                style={{ "--gap": "10px" }}
              >
                <a
                  className="c-btn -secondary -default has-icon icon-right"
                  href="/request-a-proposal"
                  title="Start a project"
                >
                  <span className="c-btn__txt">{"Start a project"}</span>
                  <span className="c-btn__ico">
                    <svg
                      aria-hidden="true"
                      className="icon icon-lib-icon-arrow5"
                      height="30"
                      role="img"
                      width="30"
                    >
                      <use xlinkHref="#lib-icon-arrow5" />
                    </svg>
                  </span>
                  <span aria-hidden="true" className="c-btn__decor" />
                </a>
              </div>
            </div>
          </div>
          <div
            className="container px-0 wp-block-ds-blocks-dst-spacer has-background"
            style={{
              backgroundColor: "#ffffff21",
              "--dst-spacer-height": "1px",
              "--dst-spacer-height_tablet": "1px",
              "--dst-spacer-height_mobile": "1px",
            }}
          />
          <div
            className="site-footer__mid gt-s gb-s"
            style={{ display: "flex", justifyContent: "center" }}
          >
            <a
              href="/"
              aria-label="Raptorwebdesign home"
              style={{ width: "min(80%, clamp(300px, 46%, 560px))" }}
            >
              <img
                src="/assets/brand/raptor-footer.svg"
                width="1159"
                height="138"
                style={{ display: "block", width: "100%", height: "auto", opacity: 0.25 }}
                alt="Raptorwebdesign"
              />
            </a>
          </div>
          <div
            className="container px-0 wp-block-ds-blocks-dst-spacer has-background"
            style={{
              backgroundColor: "#ffffff21",
              "--dst-spacer-height": "1px",
              "--dst-spacer-height_tablet": "1px",
              "--dst-spacer-height_mobile": "1px",
            }}
          />
          <div
            className="site-footer__bottom ds-columns gt-s gb-custom"
            style={{ "--gb-custom": "2rem", "--gb-custom-mobile": "6rem" }}
          >
            <div
              className="ds-columns__inner container"
              style={{
                "--ds-row-gap": "2rem",
                "--ds-columns-count": "3",
                "--grid-template-columns":
                  "var(--col1_desktop-fr, 1fr) var(--col2_desktop-fr, 1fr) var(--col3_desktop-fr, 1fr)",
                "--col1_desktop-fr": "0.75fr",
                "--col3_desktop-fr": "0.75fr",
                "--grid-template-columns_tablet":
                  "var(--col1_tablet-fr, 1fr) var(--col2_tablet-fr, 1fr) var(--col3_tablet-fr, 1fr)",
                "--grid-template-columns_mobile": "var(--col1_mobile-fr, 1fr)",
                "--ds-columns-count_mobile": "1",
              }}
            >
              <div className="ds-row items-center">
                <div
                  className="ds-column"
                  style={{ "--text-align-mobile": "center" }}
                >
                  <p>{"© 2026 Raptorwebdesign. All Rights Reserved."}</p>
                </div>
                <div
                  className="ds-column items-center flex-center"
                  style={{
                    "--col-gap": "1rem",
                    "--text-align-desktop": "center",
                    "--text-align-tablet": "center",
                    "--text-align-mobile": "center",
                  }}
                >
                  <nav
                    aria-label="Menu 5"
                    className="items-justified-space-between wp-block-navigation is-horizontal is-content-justification-space-between is-layout-flex wp-container-core-navigation-is-layout-527fa812 wp-block-navigation-is-layout-flex"
                  >
                    <ul className="wp-block-navigation__container items-justified-space-between wp-block-navigation">
                      <li className="wp-block-navigation-item wp-block-navigation-link">
                        <a
                          className="wp-block-navigation-item__content"
                          href="/services"
                        >
                          <span className="wp-block-navigation-item__label">
                            {"Services"}
                          </span>
                        </a>
                      </li>
                      <li className="wp-block-navigation-item wp-block-navigation-link">
                        <a
                          className="wp-block-navigation-item__content"
                          href="/#packages"
                        >
                          <span className="wp-block-navigation-item__label">
                            {"Packages"}
                          </span>
                        </a>
                      </li>
                    <li className="wp-block-navigation-item"><a href="/#portfolio">Portfolio</a></li>
                      <li className="wp-block-navigation-item"><a href="/#process">Process</a></li>
                      <li className="wp-block-navigation-item"><a href="/sitemap">Sitemap</a></li></ul>
                  </nav>
                </div>
                <div
                  className="ds-column items-end flex-center mobile-items-center wp-elements-3"
                  style={{
                    "--text-align-desktop": "right",
                    "--text-align-mobile": "center",
                  }}
                >
                  <div className="dst-simple-text container-fluid px-0 wp-block-ds-blocks-simple-text">
                    <div className="dst-simple-text__inner is-wysiwyg">
                      <p className="has-secondary-1-color has-text-color has-link-color wp-elements-4 wp-block-paragraph">
                        <a href="/contact">Contact us</a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
