import agency from "./AgencySections.module.css";
export default function Process() {
  return (
    <div
      id="process"
      style={{ scrollMarginTop: "88px" }}
      className="dst-wrapper container-fluid gt-l gb-l wp-block-ds-blocks-dst-wrapper"
    >
      <div
        className="c-bg"
        style={{ "--dst--bg-layer": "var(--dst--secondary-color1)" }}
      />
      <div className="c-decoration">
        <div
          className="c-decoration__blur"
          style={{
            "--gradient_spot1_color": "#9536e514",
            "--gradient_spot1_w": "50rem",
            "--gradient_spot1_h": "50rem",
            "--gradient_spot1_x": "90%",
            "--gradient_spot1_y": "10%",
            "--gradient-image":
              "radial-gradient(var(--gradient_spot1_w) var(--gradient_spot1_h) at left var(--gradient_spot1_x) top var(--gradient_spot1_y), var(--gradient_spot1_color), transparent)",
          }}
        />
        <div
          className="c-decoration__blur"
          style={{
            "--gradient_spot1_color": "#009cff17",
            "--gradient_spot1_w": "50rem",
            "--gradient_spot1_h": "50rem",
            "--gradient_spot1_x": "90%",
            "--gradient_spot1_y": "15%",
            "--gradient-image":
              "radial-gradient(var(--gradient_spot1_w) var(--gradient_spot1_h) at left var(--gradient_spot1_x) top var(--gradient_spot1_y), var(--gradient_spot1_color), transparent)",
          }}
        />
      </div>{" "}
      <div className="dst-wrapper__inner">
        <div className="ds-columns container gt gb">
          <div
            className="ds-columns__inner"
            style={{
              "--ds-row-gap": "4.5rem",
              "--ds-columns-count": "2",
              "--grid-template-columns":
                "var(--col1_desktop-fr, 1fr) var(--col2_desktop-fr, 1fr)",
              "--col2_desktop-fr": "1.25fr",
              "--grid-template-columns_tablet":
                "var(--col1_tablet-fr, 1fr) var(--col2_tablet-fr, 1fr)",
              "--grid-template-columns_mobile": "var(--col1_mobile-fr, 1fr)",
              "--ds-columns-count_mobile": "1",
            }}
          >
            <div className="ds-row">
              <div className="ds-column wp-container-3 is-position-sticky">
                <div
                  className="container-custom container-left px-0 gt-s gb-custom dst-heading text-left text-left-mobile is-style-colors-inverted wp-block-ds-blocks-c-heading"
                  style={{
                    "--l-container-width": "85%",
                    "--gb-custom": "var(--vertical-gap)",
                    "--gb-custom-mobile": "0px",
                  }}
                >
                  <div
                    className="c-heading"
                    style={{
                      "--dst--title-fs": "5.8rem",
                      "--dst--title-lh": "1.1",
                      "--dst--title-ls": "-0.01em",
                      "--dst--subtitle-lh": "1.6",
                    }}
                  >
                    <div className="c-heading__pre">{"OUR WORKING APPROACH"}</div>
                    <h2 className="c-heading__title -h2">
                      {"Our Custom Website Design Process"}
                    </h2>
                  </div>
                  <div className="c-heading__description is-wysiwyg">
                    <ol className={agency.phases}>
                      <li>
                        <strong>Discovery</strong>We identify your target
                        audience and establish clear objectives for a successful
                        website launch.
                      </li>
                      <li>
                        <strong>Strategy &amp; Development</strong>We analyze
                        your industry, outline user journeys, and develop your
                        website.
                      </li>
                      <li>
                        <strong>Promotion</strong>Once live, we attract website
                        visitors through SEO, social media, and targeted paid
                        advertising.
                      </li>
                    </ol>
                  </div>
                </div>
              </div>
              <div className="ds-column">
                <div className="dst-cards is-style-colors-inverted cards-accordion cards-line-decor dst-cards--responsive-accordion container px-0 wp-block-ds-blocks-c-cards">
                  <div
                    className="dst-cards__grid text-left media-contain media-contain-mobile r-4x3 r-16x9-mobile is-horizontal is-flip align-center has-overlay has-border"
                    style={{
                      "--l-block__col": "1",
                      "--l-block__col-tablet": "1",
                      "--l-block__col-mobile": "1",
                      "--l-block__padding-block": "2rem",
                      "--l-block__padding-block-tablet": "20px",
                      "--l-block__padding-block-mobile": "20px",
                      "--l-block__padding-inline": "2rem",
                      "--l-block__padding-inline-tablet": "20px",
                      "--l-block__padding-inline-mobile": "20px",
                      "--c-block__gap": "0.5rem",
                      "--c-block__title-fs": "var(--dst--subtitle-fs)",
                      "--c-block__title-fw": "600",
                      "--c-block__text-fs": "1.8rem",
                      "--c-block__text-fsM": "14px",
                      "--c-block__tagline-fs": "14px",
                      "--c-block__tagline-fsM": "14px",
                      "--c-block__tagline-fw": "700",
                      "--c-block__tagline-ls": "0.1em",
                      "--c-block__tagline-color": "#3b7bce",
                      "--c-block__shadow":
                        "0 1px 2px 0 rgba(0, 4, 43, 0.04), 0 12px 32px 0 rgba(0, 4, 43, 0.06)",
                      "--c-block__border-color": "#00042b17",
                      "--c-block__border-width": "1px",
                      "--c-overlay__bg": "var(--dst--secondary-color1)",
                      "--c-overlay__opacity": "0.5",
                      "--c-block__ratio": "40%",
                      "--c-block__padding": "2.4rem",
                    }}
                  >
                    <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                      <article className="c-block dst-card">
                        <div className="c-block__media" style={{}}>
                          <figure className="c-media c-media__primary">
                            <img
                              alt=""
                              className="c-media__src ewww_webp"
                              decoding="async"
                              height="210"
                              loading="lazy"
                              src="/assets/images/2026/12/web-strategy-img.png.webp"
                              width="290"
                            />{" "}
                          </figure>
                        </div>
                        <div className="c-block__body">
                          <div className="c-block__tagline">
                            <span>{"STEP 01"}</span>
                          </div>
                          <h3 className="c-block__title">{"Website Strategy"}</h3>
                          <div className="c-block__content">
                            <div>
                              <div className="c-block__description">
                                {
                                  "Every successful website begins with understanding your business. We examine your objectives, target market, competitors, existing website strengths, and areas that need improvement. These findings shape a strategic roadmap designed to support your brand's long-term direction and future growth."
                                }
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                    <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                      <article className="c-block dst-card">
                        <div className="c-block__media" style={{}}>
                          <figure className="c-media c-media__primary">
                            <img
                              alt=""
                              className="c-media__src ewww_webp"
                              decoding="async"
                              height="210"
                              loading="lazy"
                              src="/assets/images/2026/12/planning-information-architecture-img.png.webp"
                              width="290"
                            />{" "}
                          </figure>
                        </div>
                        <div className="c-block__body">
                          <div className="c-block__tagline">
                            <span>{"STEP 02"}</span>
                          </div>
                          <h3 className="c-block__title">
                            {"Structure & Content Planning"}
                          </h3>
                          <div className="c-block__content">
                            <div>
                              <div className="c-block__description">
                                {
                                  "We arrange your website content, establish its structure, and create intuitive navigation paths that help users locate information and move forward with confidence."
                                }
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                    <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                      <article className="c-block dst-card">
                        <div className="c-block__media" style={{}}>
                          <figure className="c-media c-media__primary">
                            <img
                              alt=""
                              className="c-media__src ewww_webp"
                              decoding="async"
                              height="210"
                              loading="lazy"
                              src="/assets/images/2026/12/messaging-conversion-funnel-img.png.webp"
                              width="290"
                            />{" "}
                          </figure>
                        </div>
                        <div className="c-block__body">
                          <div className="c-block__tagline">
                            <span>{"STEP 03"}</span>
                          </div>
                          <h3 className="c-block__title">
                            {"Communication & Conversion Strategy"}
                          </h3>
                          <div className="c-block__content">
                            <div>
                              <div className="c-block__description">
                                {
                                  "We develop audience-focused messaging and purposeful calls to action, guiding visitors through each interaction toward a specific and measurable business objective."
                                }
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                    <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                      <article className="c-block dst-card">
                        <div className="c-block__media" style={{}}>
                          <figure className="c-media c-media__primary">
                            <img
                              alt=""
                              className="c-media__src ewww_webp"
                              decoding="async"
                              height="210"
                              loading="lazy"
                              src="/assets/images/2026/12/wireframes-UX-design-img.png.webp"
                              width="290"
                            />{" "}
                          </figure>
                        </div>
                        <div className="c-block__body">
                          <div className="c-block__tagline">
                            <span>{"STEP 04"}</span>
                          </div>
                          <h3 className="c-block__title">
                            {"Wireframing & Experience Design"}
                          </h3>
                          <div className="c-block__content">
                            <div>
                              <div className="c-block__description">
                                {
                                  "We establish page structures and essential interactions before designing visuals, ensuring visitors can navigate your website effortlessly across different screen sizes."
                                }
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                    <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                      <article className="c-block dst-card">
                        <div className="c-block__media" style={{}}>
                          <figure className="c-media c-media__primary">
                            <img
                              alt=""
                              className="c-media__src ewww_webp"
                              decoding="async"
                              height="210"
                              loading="lazy"
                              src="/assets/images/2026/12/custom-web-development-integration-img.png.webp"
                              width="290"
                            />{" "}
                          </figure>
                        </div>
                        <div className="c-block__body">
                          <div className="c-block__tagline">
                            <span>{"STEP 05"}</span>
                          </div>
                          <h3 className="c-block__title">
                            {"Tailored Web Development & Connectivity"}
                          </h3>
                          <div className="c-block__content">
                            <div>
                              <div className="c-block__description">
                                {
                                  "We develop your website according to business specifications while integrating the systems and applications essential to your operations."
                                }
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                    <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                      <article className="c-block dst-card">
                        <div className="c-block__media" style={{}}>
                          <figure className="c-media c-media__primary">
                            <img
                              alt=""
                              className="c-media__src ewww_webp"
                              decoding="async"
                              height="210"
                              loading="lazy"
                              src="/assets/images/2026/12/testing-quality-assurance-img.png.webp"
                              width="290"
                            />{" "}
                          </figure>
                        </div>
                        <div className="c-block__body">
                          <div className="c-block__tagline">
                            <span>{"STEP 06"}</span>
                          </div>
                          <h3 className="c-block__title">
                            {"Validation & Quality Testing"}
                          </h3>
                          <div className="c-block__content">
                            <div>
                              <div className="c-block__description">
                                {
                                  "We evaluate functionality, mobile compatibility, accessibility, and speed across different devices and browsers."
                                }
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                    <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
                      <article className="c-block dst-card">
                        <div className="c-block__media" style={{}}>
                          <figure className="c-media c-media__primary">
                            <img
                              alt=""
                              className="c-media__src ewww_webp"
                              decoding="async"
                              height="210"
                              loading="lazy"
                              src="/assets/images/2026/12/launch-ongoing-optimization-img.png.webp"
                              width="290"
                            />{" "}
                          </figure>
                        </div>
                        <div className="c-block__body">
                          <div className="c-block__tagline">
                            <span>{"STEP 07"}</span>
                          </div>
                          <h3 className="c-block__title">
                            {"Deployment & Continuous Improvement"}
                          </h3>
                          <div className="c-block__content">
                            <div>
                              <div className="c-block__description">
                                {
                                  "We ready your website for publication, track its performance, and apply findings to inform continuous enhancements."
                                }
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
