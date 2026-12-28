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
              "linear-gradient(120deg, #087BA9 7.74%, #075D98 45.77%, #36218A 92.26%)",
          }}
        />
        <div className="c-decoration">
          <div
            className="c-decoration__item"
            style={{
              "--c-decoration-position-desktop-left": "50%",
              "--c-decoration-position-desktop-top": "16%",
              "--c-decoration-transform-desktop":
                "translate(calc(-1 * 50%), calc(-1 * 50%))",
              "--c-decoration-display-desktop": "block",
              "--c-decoration-width-desktop": "100%",
              "--c-decoration-size-desktop": "none",
              "--c-decoration-position-mobile-left": "50%",
              "--c-decoration-position-mobile-top": "2%",
            }}
          >
            <img
              alt=""
              fetchPriority="high"
              src="/assets/images/2026/08/footer-bg.svg"
            />
          </div>
        </div>{" "}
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
                  href="https://www.digitalsilk.com/request-a-quote/"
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
          <div className="site-footer__mid ds-columns gt-s gb-s">
            <div
              className="ds-columns__inner container"
              style={{
                "--ds-row-gap": "4rem",
                "--ds-row-gap-tablet": "1rem",
                "--ds-row-gap-mobile": "1rem",
                "--ds-columns-count": "2",
                "--grid-template-columns":
                  "var(--col1_desktop-fr, 1fr) var(--col2_desktop-fr, 1fr)",
                "--col1_desktop-fr": "0.25fr",
                "--grid-template-columns_tablet":
                  "var(--col1_tablet-fr, 1fr) var(--col2_tablet-fr, 1fr)",
                "--grid-template-columns_mobile": "var(--col1_mobile-fr, 1fr)",
                "--ds-columns-count_mobile": "1",
              }}
            >
              <div className="ds-row">
                <div
                  className="ds-column items-start flex-center wp-elements-2"
                  style={{
                    "--text-align-desktop": "left",
                    "--text-align-tablet": "left",
                    "--text-align-mobile": "left",
                  }}
                >
                  <div className="container-fluid px-0 wp-block-ds-blocks-c-media">
                    <div className="dst-media">
                      <figure className="dst-media__primary is-image media-contain media-contain-tablet media-contain-mobile r-none r-none-tablet r-default-mobile">
                        <span
                          aria-label="Digital Silk logo"
                          className="c-media__svg"
                          role="img"
                        >
                          <svg
                            fill="none"
                            height="27"
                            viewBox="0 0 200 27"
                            width="200"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g fill="#1b398f">
                              <path d="m5.35922 21.2816h3.02913c2.79615 0 4.89325-.6214 6.13595-1.9418 1.3204-1.3204 1.9417-3.3398 1.9417-6.1359s-.6213-4.81555-1.9417-6.13594-3.3398-1.94175-6.13595-1.94175h-3.02913zm-5.35922 4.5048v-25.165041h6.83495c2.71845 0 4.81555.15534 6.36895.543691 1.5534.38835 2.9514 1.00971 4.1165 1.86408 1.5534 1.16505 2.7184 2.5631 3.4951 4.27184s1.1651 3.72813 1.1651 5.90293c0 2.2524-.3884 4.1942-1.2427 5.9806-.7767 1.7087-1.9418 3.1844-3.4952 4.2718-1.165.8544-2.4077 1.3981-3.8058 1.7864-1.3981.3884-3.49515.5437-6.13593.5437zm26.6408-25.165041h5.3592v25.165041h-5.3592zm21.9806 11.883541h13.1262c0 .1553 0 .3106.0777.466v.7767c0 3.8058-1.0874 6.8349-3.2622 9.165-2.1747 2.3301-4.9709 3.4952-8.3883 3.4952-3.8835 0-7.1457-1.2427-9.6311-3.7282-2.5631-2.4854-3.8058-5.6699-3.8058-9.4757 0-3.80584 1.2427-6.99031 3.8058-9.47574 2.5631-2.48544 5.7476-3.72816 9.6311-3.72816 2.0194 0 3.9611.466019 5.6699 1.32039 1.7087.85437 3.2621 2.17476 4.5825 3.88349l-3.6505 2.71845c-.8544-1.16505-1.8641-2.01942-2.8738-2.48544s-2.1747-.7767-3.4951-.7767c-2.4855 0-4.5049.7767-5.9806 2.3301s-2.2524 3.65051-2.2524 6.21361.7767 4.5825 2.2524 6.1359 3.4175 2.3301 5.8252 2.3301c1.7865 0 3.1845-.3883 4.2719-1.2427s1.6311-1.9418 1.6311-3.2621v-.3107h-3.8059zm17.5534-11.883541h5.3592v25.165041h-5.3592zm20.5048 4.582521v20.58252h-5.3592v-20.58252h-6.2136v-4.582521h20.0389l-1.7088 4.582521zm20.5044-4.582521h-6.135l-9.5538 25.165041h5.7476s6.6022-20.27184 6.7572-21.12621c.155.85437 3.495 11.49511 3.495 11.49511h-4.66l8 9.5534h6.136zm12.428 25.165041v-25.165041h5.359v20.582541h6.058l3.884 4.5825z" />
                              <path d="m156.817.621359h5.359v25.165041h-5.359zm22.602 20.660241h-6.136v-20.660241h-5.359v25.242741h15.3zm11.262-9.1651 9.01-11.495141h-6.214l-8.388 11.417441v-11.417441h-5.437v13.747541l5.437 6.369v-8.1554l8.466 13.2039h6.446zm-39.923 2.4078c-1.009-1.2427-2.64-2.3301-4.737-3.3398-.311-.1554-.699-.3107-1.165-.5437-2.564-1.0874-3.884-2.33012-3.884-3.65051 0-.85437.311-1.5534 1.01-2.09709.621-.54368 1.475-.77669 2.563-.77669.854 0 1.631.15534 2.252.54369.622.38834 1.165.93203 1.476 1.63106l3.184-3.02912c-.854-1.16505-1.864-1.94175-2.951-2.485441-1.087-.543689-2.408-.776699-3.961-.776699-2.641 0-4.738.699029-6.369 2.01942-1.631 1.32039-2.486 3.02913-2.486 5.12621 0 1.5534.389 2.79612 1.243 3.88347.855 1.0874 2.408 2.2525 4.583 3.3398l1.864.9321c2.408 1.165 3.65 2.3301 3.65 3.5728 0 1.0097-.388 1.7864-1.087 2.4078-.699.6213-1.709.932-3.029.932-1.01 0-2.02-.233-2.796-.7767-.855-.5437-1.476-1.2427-1.787-2.1748l-2.796.0777 5.981 7.068c.621.0776 1.242.1553 1.941.1553 2.719 0 4.894-.699 6.525-2.0971 1.631-1.398 2.408-3.2621 2.408-5.6699-.078-1.631-.622-3.0291-1.632-4.2718z" />
                            </g>
                          </svg>
                        </span>{" "}
                      </figure>
                    </div>
                  </div>
                </div>
                <div className="ds-column">
                  <div className="container px-0 gt-s gb-s dst-list wp-block-ds-blocks-c-list">
                    <ul
                      className="dst-list__grid is-row is-flex items-start justify-between flex-item-equal"
                      style={{
                        "--dst-list__col": "4",
                        "--dst-list__gap-vertical": "1rem",
                        "--dst-list__gap-vertical-tablet": "20px",
                        "--dst-list__gap-vertical-mobile": "20px",
                        "--dst-list__element-gap": "0.2rem",
                        "--dst-list__direction": "row",
                        "--dst-list__media-size": "20px",
                        "--dst-list__title-fs": "15px",
                        "--dst-list__title-fsM": "14px",
                        "--dst-list__title-fw": "700",
                        "--dst-list__title-ff": "var(--dst--font-secondary)",
                        "--dst-list__title-lh": "1.2",
                        "--dst-list__title-ls": "0.03em",
                        "--dst-list__title-color":
                          "var(--dst--base-heading-color)",
                        "--dst-list__subtitle-fs": "1.4rem",
                        "--dst-list__subtitle-fsM": "11px",
                        "--dst-list__subtitle-lh": "1.6",
                        "--dst-list__hero-fs": "89rem",
                        "--dst-list__hero-fw": "700",
                        "--dst-list__hero-lh": ".8",
                        "--dst-list__hero-color": "#ffffff1c",
                      }}
                    >
                      <li className="dst-list__item wp-block-ds-blocks-c-list-item">
                        <div className="dst-list__hero">{" FL "}</div>
                        <div className="dst-list__content">
                          <div className="dst-list__title">{" Miami "}</div>
                        </div>
                      </li>
                      <li className="dst-list__item wp-block-ds-blocks-c-list-item">
                        <div className="dst-list__hero">{" NY "}</div>
                        <div className="dst-list__content">
                          <div className="dst-list__title">{" New York "}</div>
                        </div>
                      </li>
                      <li className="dst-list__item wp-block-ds-blocks-c-list-item">
                        <div className="dst-list__hero">{" IL "}</div>
                        <div className="dst-list__content">
                          <div className="dst-list__title">{" Chicago "}</div>
                        </div>
                      </li>
                      <li className="dst-list__item wp-block-ds-blocks-c-list-item">
                        <div className="dst-list__hero">{" CA "}</div>
                        <div className="dst-list__content">
                          <div className="dst-list__title">{" San Diego "}</div>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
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
                  <p>{"© 2026 Digital Silk. All Rights Reserved."}</p>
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
                          href="https://www.digitalsilk.com/services/"
                        >
                          <span className="wp-block-navigation-item__label">
                            {"Services"}
                          </span>
                        </a>
                      </li>
                      <li className="wp-block-navigation-item wp-block-navigation-link">
                        <a
                          className="wp-block-navigation-item__content"
                          href="https://www.digitalsilk.com/digital-silk-reviews/"
                        >
                          <span className="wp-block-navigation-item__label">
                            {"Reviews"}
                          </span>
                        </a>
                      </li>
                      <li className="wp-block-navigation-item wp-block-navigation-link">
                        <a
                          className="wp-block-navigation-item__content"
                          href="https://www.digitalsilk.com/sitemap/"
                        >
                          <span className="wp-block-navigation-item__label">
                            {"Sitemap"}
                          </span>
                        </a>
                      </li>
                      <li className="wp-block-navigation-item wp-block-navigation-link">
                        <a
                          className="wp-block-navigation-item__content"
                          href="https://www.digitalsilk.com/privacy-policy/"
                        >
                          <span className="wp-block-navigation-item__label">
                            {"Privacy Policy"}
                          </span>
                        </a>
                      </li>
                      <li className="wp-block-navigation-item wp-block-navigation-link">
                        <a
                          className="wp-block-navigation-item__content"
                          href="https://www.digitalsilk.com/accessibility/"
                        >
                          <span className="wp-block-navigation-item__label">
                            {"Accessibility"}
                          </span>
                        </a>
                      </li>
                    </ul>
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
                        <a href="tel:8002069413">
                          <strong>{"Call us at (800) 206-9413"}</strong>
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="dst-simple-text container-fluid px-0 wp-block-ds-blocks-simple-text">
                    <div className="dst-simple-text__inner is-wysiwyg">
                      <p className="has-secondary-1-color has-text-color has-link-color wp-elements-5 wp-block-paragraph">
                        <strong>
                          {"Address: "}
                          <a
                            data-id="https://maps.app.goo.gl/5hKvt6Rftr4oCa2m6"
                            data-type="link"
                            href="https://maps.app.goo.gl/5hKvt6Rftr4oCa2m6"
                            rel="noreferrer noopener"
                            target="_blank"
                          >
                            {
                              "17975 Collins Ave Suite 3401, Miami, FL 33160, United States"
                            }
                          </a>
                        </strong>
                        <br />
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
