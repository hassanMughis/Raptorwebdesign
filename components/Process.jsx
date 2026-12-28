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
                    <div className="c-heading__pre">{"HOW WE WORK"}</div>
                    <h2 className="c-heading__title -h2">
                      {"Custom Web Design Process"}
                    </h2>
                  </div>
                  <div className="c-heading__description is-wysiwyg">
                    <ol className={agency.phases}>
                      <li>
                        <strong>Consultation</strong>Tell us who you want to
                        reach and what a successful launch looks like.
                      </li>
                      <li>
                        <strong>Research &amp; development</strong>We study your
                        market, map the customer journey and build your site.
                      </li>
                      <li>
                        <strong>Marketing</strong>After launch, we use search,
                        social media and paid campaigns to bring visitors to
                        your site.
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
                          <h3 className="c-block__title">{"Web Strategy"}</h3>
                          <div className="c-block__content">
                            <div>
                              <div className="c-block__description">
                                {
                                  " Before anything gets built, we sit down and learn your business. Goals, audience, competition, what your current site does well and where it falls short. From there, we put together a plan that gives your brand room to grow. "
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
                            {"Planning & Information Architecture"}
                          </h3>
                          <div className="c-block__content">
                            <div>
                              <div className="c-block__description">
                                {
                                  " We organize your content, map the sitemap and define clear user journeys so visitors can find what they need and take the next step. "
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
                            {"Messaging & Conversion Funnel"}
                          </h3>
                          <div className="c-block__content">
                            <div>
                              <div className="c-block__description">
                                {
                                  " We shape the messaging and calls to action around your audience, connecting each stage of the journey to a clear conversion goal. "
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
                            {"Wireframes & UX Design"}
                          </h3>
                          <div className="c-block__content">
                            <div>
                              <div className="c-block__description">
                                {
                                  " We map page layouts and key interactions before visual design, making the experience easy to understand and navigate on every device. "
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
                            {"Custom Web Development & Integration"}
                          </h3>
                          <div className="c-block__content">
                            <div>
                              <div className="c-block__description">
                                {
                                  " We build the website around your requirements and connect the platforms and tools your business relies on. "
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
                            {"Testing & Quality Assurance"}
                          </h3>
                          <div className="c-block__content">
                            <div>
                              <div className="c-block__description">
                                {
                                  " We check functionality, responsiveness, accessibility and performance across devices and browsers before launch. "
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
                            {"Launch & Ongoing Optimization"}
                          </h3>
                          <div className="c-block__content">
                            <div>
                              <div className="c-block__description">
                                {
                                  " We prepare the website for launch, monitor performance and use insights to guide ongoing improvements. "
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
