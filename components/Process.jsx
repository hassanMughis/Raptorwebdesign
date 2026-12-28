import agency from "./AgencySections.module.css";
export default function Process() {
  return (
    <div className="dst-wrapper container-fluid gt-l gb-l wp-block-ds-blocks-dst-wrapper">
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
        <div
          className="container px-0 gt gb-s dst-heading text-left text-left-mobile is-style-colors-inverted dst-heading-v2 wp-block-ds-blocks-c-heading"
          style={{ "--heading-ratio": "50%", "--heading-gap": "5rem" }}
        >
          <div
            className="c-heading"
            style={{
              "--dst--pretitle-fs": "2.2rem",
              "--dst--pretitle-fsM": "15px",
              "--dst--pretitle-ls": "0.1em",
              "--dst--title-fs": "5.8rem",
              "--dst--title-fsM": "30px",
              "--dst--title-lh": "1.1",
              "--dst--title-ls": "-0.01em",
              "--dst--subtitle-lh": "1.6",
            }}
          >
            <div className="c-heading__pre">{"Industries"}</div>
            <h2 className="c-heading__title -h2">
              {"Custom Websites Built For Your Industry"}
            </h2>
          </div>
          <div className="c-heading__description is-wysiwyg">
            <div className="dst-simple-text container-fluid px-0 wp-block-ds-blocks-simple-text">
              <div className="dst-simple-text__inner is-wysiwyg">
                <p className="wp-block-paragraph">
                  {
                    "Every industry buys differently. We bring what we have learned from building for leaders in each one, so you get fewer surprises and better decisions on architecture, content and conversion."
                  }
                </p>
              </div>
            </div>
            <div
              className="dst-button-group c-block__btn is-horizontal gt-custom wp-block-ds-blocks-button-group"
              style={{
                "--gap": "10px",
                "--gt-custom": "3rem",
                "--gt-custom-mobile": "20px",
              }}
            >
              <a
                className="c-btn -link-v2 -default has-icon icon-right"
                href="https://www.digitalsilk.com/web-design-portfolio/"
                title="View all industry portfolio"
              >
                <span className="c-btn__txt">
                  {"View all industry portfolio"}
                </span>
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
        <div className="dst-cards is-style-colors-inverted has-dst-slider has-dst-slider-bleed-right cards-v6 container px-0 wp-block-ds-blocks-c-cards">
          <div
            className="dst-cards__grid text-left media-cover media-cover-mobile r-custom r-16x9-mobile dst-slider has-right-bleed has-border"
            data-dst-slider="true"
            data-slider-settings={
              '{"showProgress":true,"bleedRight":true,"bleedRightVisibleItems":3,"arrowsPosition":"bottom","arrowIcon":"33402","arrowIconEnabled":true}'
            }
            style={{
              "--l-block__col": "4",
              "--l-block__padding-block": "2.4rem",
              "--l-block__padding-inline": "2.4rem",
              "--c-block__gap": "1.5rem",
              "--c-block__title-fs": "var(--dst--h4-fs)",
              "--c-block__title-fsM": "var(--dst--h4-fsM)",
              "--c-block__title-fw": "var(--dst--h4-fw)",
              "--c-block__title-ff": "var(--dst--h4-ff)",
              "--c-block__title-lh": "var(--dst--h4-lh)",
              "--c-block__title-ls": "var(--dst--h4-ls)",
              "--c-block__title-tt": "var(--dst--h4-tt)",
              "--c-block__title-color": "var(--dst--base-heading-color)",
              "--c-block__text-fs": "var(--dst--smaller-text-size)",
              "--c-block__text-fsM": "14px",
              "--c-block__text-lc": "4",
              "--c-block__tagline-fs": "var(--dst--tagline-fs)",
              "--c-block__tagline-fsM": "var(--dst--tagline-fsM)",
              "--c-block__tagline-fw": "var(--dst--tagline-fw)",
              "--c-block__tagline-ls": "var(--dst--tagline-ls)",
              "--c-block__tagline-tt": "var(--dst--tagline-tt)",
              "--c-block__tagline-color": "var(--dst--base-heading-color)",
              "--c-block__border-color": "#00042b17",
              "--c-block__border-width": "1px",
              "--c-block__body-padding": "3rem 2.4rem",
              "--dst-slider-cols": "3",
              "--aspect-ratio1": "2",
              "--aspect-ratio2": "1",
            }}
          >
            <template
              className="dst-slider__arrow-template"
              dangerouslySetInnerHTML={{
                __html:
                  '<img alt="arrow pointing toward right" class="icon icon-33402 -library" decoding="async" height="30" loading="lazy" role="presentation" src="/assets/images/2026/08/lib-arrow-rainbow.webp" width="18">',
              }}
            />
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label="https://www.digitalsilk.com/web-design/automotive-transportation/"
                  className="c-block__link"
                  href="https://www.digitalsilk.com/web-design/automotive-transportation/"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt="Massimo Motor portfolio image"
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="288"
                        loading="lazy"
                        src="/assets/images/2026/07/Massimo-Motor-portfolio-image.png.webp"
                        width="400"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">
                      {"Automotive & Transportation"}
                    </h3>
                    <div className="c-block__content">
                      <div>
                        <div className="c-block__description">
                          {
                            " Websites that help buyers explore vehicles, compare options and find a dealer. Featured work includes Massimo Motor. "
                          }
                        </div>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="c-block__buttons is-presentational"
                      data-ds-presentational="true"
                      inert
                    >
                      <span
                        className="c-btn -link-v2 -default has-icon icon-right"
                        title="EXPLORE AUTOMOTIVE WEB DESIGN"
                      >
                        <span className="c-btn__txt">
                          {"EXPLORE AUTOMOTIVE WEB DESIGN"}
                        </span>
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
                      </span>{" "}
                    </div>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label={"Consumer Goods & Product"}
                  className="c-block__link"
                  href="https://www.digitalsilk.com/web-design/consumer-goods-products/"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt=""
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="184"
                        loading="lazy"
                        src="/assets/images/2026/12/consumer-goods-product-img.jpg.webp"
                        width="400"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">
                      {"Consumer Goods & Product"}
                    </h3>
                    <div className="c-block__content">
                      <div>
                        <div className="c-block__description">
                          {
                            " Product-led experiences that bring brand stories to life and make discovery effortless. Featured work includes Bang & Olufsen. "
                          }
                        </div>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="c-block__buttons is-presentational"
                      data-ds-presentational="true"
                      inert
                    >
                      <span
                        className="c-btn -link-v2 -default has-icon icon-right"
                        title="EXPLORE CONSUMER GOODS WEB DESIGN"
                      >
                        <span className="c-btn__txt">
                          {"EXPLORE CONSUMER GOODS WEB DESIGN"}
                        </span>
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
                      </span>{" "}
                    </div>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label="Ecommerce"
                  className="c-block__link"
                  href="https://www.digitalsilk.com/ecommerce/"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt=""
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="184"
                        loading="lazy"
                        src="/assets/images/2026/12/ecommerce-img.jpg.webp"
                        width="400"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">{"Ecommerce"}</h3>
                    <div className="c-block__content">
                      <div>
                        <div className="c-block__description">
                          {
                            " Online shopping experiences built around product discovery, intuitive navigation and a clear path to purchase. "
                          }
                        </div>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="c-block__buttons is-presentational"
                      data-ds-presentational="true"
                      inert
                    >
                      <span
                        className="c-btn -link-v2 -default has-icon icon-right"
                        title="EXPLORE ECOMMERCE WEB DESIGN"
                      >
                        <span className="c-btn__txt">
                          {"EXPLORE ECOMMERCE WEB DESIGN"}
                        </span>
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
                      </span>{" "}
                    </div>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label={"Software & Tech"}
                  className="c-block__link"
                  href="https://www.digitalsilk.com/web-design/technology-software/"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt=""
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="184"
                        loading="lazy"
                        src="/assets/images/2026/12/software-tech-img.jpg.webp"
                        width="400"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">{"Software & Tech"}</h3>
                    <div className="c-block__content">
                      <div>
                        <div className="c-block__description">
                          {
                            " Role-based journeys, demo funnels and product architecture for complex platforms. Clients include Zywave, FieldEdge and IBM. "
                          }
                        </div>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="c-block__buttons is-presentational"
                      data-ds-presentational="true"
                      inert
                    >
                      <span
                        className="c-btn -link-v2 -default has-icon icon-right"
                        title="EXPLORE TECHNOLOGY WEB DESIGN"
                      >
                        <span className="c-btn__txt">
                          {"EXPLORE TECHNOLOGY WEB DESIGN"}
                        </span>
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
                      </span>{" "}
                    </div>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label={"Education & University"}
                  className="c-block__link"
                  href="https://www.digitalsilk.com/web-design/education/"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt=""
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="184"
                        loading="lazy"
                        src="/assets/images/2026/12/education-university-img.jpg.webp"
                        width="400"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">
                      {"Education & University"}
                    </h3>
                    <div className="c-block__content">
                      <div>
                        <div className="c-block__description">
                          {
                            " Digital experiences that connect students with programs, faculty and campus life. Featured work includes Northwestern Medill. "
                          }
                        </div>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="c-block__buttons is-presentational"
                      data-ds-presentational="true"
                      inert
                    >
                      <span
                        className="c-btn -link-v2 -default has-icon icon-right"
                        title="EXPLORE EDUCATION WEB DESIGN"
                      >
                        <span className="c-btn__txt">
                          {"EXPLORE EDUCATION WEB DESIGN"}
                        </span>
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
                      </span>{" "}
                    </div>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label="Energy"
                  className="c-block__link"
                  href="https://www.digitalsilk.com/web-design/energy-providers/"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt=""
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="184"
                        loading="lazy"
                        src="/assets/images/2026/12/energy-img-v2.jpg.webp"
                        width="400"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">{"Energy"}</h3>
                    <div className="c-block__content">
                      <div>
                        <div className="c-block__description">
                          {
                            " Multi-audience, multi-market platforms under one brand. Featured work includes Puma Energy’s B2B and consumer experiences. "
                          }
                        </div>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="c-block__buttons is-presentational"
                      data-ds-presentational="true"
                      inert
                    >
                      <span
                        className="c-btn -link-v2 -default has-icon icon-right"
                        title="EXPLORE ENERGY WEB DESIGN"
                      >
                        <span className="c-btn__txt">
                          {"EXPLORE ENERGY WEB DESIGN"}
                        </span>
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
                      </span>{" "}
                    </div>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label={"Finance & Banking"}
                  className="c-block__link"
                  href="https://www.digitalsilk.com/web-design/finance-banking/"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt=""
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="184"
                        loading="lazy"
                        src="/assets/images/2026/12/finance-banking-img.jpg.webp"
                        width="400"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">{"Finance & Banking"}</h3>
                    <div className="c-block__content">
                      <div>
                        <div className="c-block__description">
                          {
                            " Approachable, trustworthy experiences for financial services, with clear information and intuitive navigation. Featured work includes Bethpage Federal Credit Union. "
                          }
                        </div>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="c-block__buttons is-presentational"
                      data-ds-presentational="true"
                      inert
                    >
                      <span
                        className="c-btn -link-v2 -default has-icon icon-right"
                        title={"EXPLORE FINANCE & BANKING WEB DESIGN"}
                      >
                        <span className="c-btn__txt">
                          {"EXPLORE FINANCE & BANKING WEB DESIGN"}
                        </span>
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
                      </span>{" "}
                    </div>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label="https://www.digitalsilk.com/web-design/food-beverage/"
                  className="c-block__link"
                  href="https://www.digitalsilk.com/web-design/food-beverage/"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt=""
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="222"
                        loading="lazy"
                        src="/assets/images/2026/11/ventura_list_3.jpg.webp"
                        width="400"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">{"Food & Beverage"}</h3>
                    <div className="c-block__content">
                      <div>
                        <div className="c-block__description">
                          {
                            " Brand and product experiences that connect food businesses with their audiences. Featured work includes Ventura Foods. "
                          }
                        </div>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="c-block__buttons is-presentational"
                      data-ds-presentational="true"
                      inert
                    >
                      <span
                        className="c-btn -link-v2 -default has-icon icon-right"
                        title={"EXPLORE FOOD & BEVERAGE WEB DESIGN"}
                      >
                        <span className="c-btn__txt">
                          {"EXPLORE FOOD & BEVERAGE WEB DESIGN"}
                        </span>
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
                      </span>{" "}
                    </div>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label="Law Firm"
                  className="c-block__link"
                  href="https://www.digitalsilk.com/web-design/law-firm/"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt=""
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="184"
                        loading="lazy"
                        src="/assets/images/2026/12/law-firm-img.jpg.webp"
                        width="400"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">{"Law Firm"}</h3>
                    <div className="c-block__content">
                      <div>
                        <div className="c-block__description">
                          {
                            " Clear practice-area journeys that help people find the right legal support. Featured work includes Spar & Bernstein. "
                          }
                        </div>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="c-block__buttons is-presentational"
                      data-ds-presentational="true"
                      inert
                    >
                      <span
                        className="c-btn -link-v2 -default has-icon icon-right"
                        title="EXPLORE LEGAL WEB DESIGN"
                      >
                        <span className="c-btn__txt">
                          {"EXPLORE LEGAL WEB DESIGN"}
                        </span>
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
                      </span>{" "}
                    </div>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label="Manufacturing"
                  className="c-block__link"
                  href="https://www.digitalsilk.com/web-design/manufacturing/"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt=""
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="184"
                        loading="lazy"
                        src="/assets/images/2026/12/manufacturing-img.jpg.webp"
                        width="400"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">{"Manufacturing"}</h3>
                    <div className="c-block__content">
                      <div>
                        <div className="c-block__description">
                          {
                            " Product catalogs, specifications and documentation organized for customers and technical buyers. Featured work includes Boston Materials. "
                          }
                        </div>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="c-block__buttons is-presentational"
                      data-ds-presentational="true"
                      inert
                    >
                      <span
                        className="c-btn -link-v2 -default has-icon icon-right"
                        title="EXPLORE MANUFACTURING WEB DESIGN"
                      >
                        <span className="c-btn__txt">
                          {"EXPLORE MANUFACTURING WEB DESIGN"}
                        </span>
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
                      </span>{" "}
                    </div>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label="https://www.digitalsilk.com/web-design/real-estate/"
                  className="c-block__link"
                  href="https://www.digitalsilk.com/web-design/real-estate/"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt=""
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="184"
                        loading="lazy"
                        src="/assets/images/2026/12/real-estate-img.jpg.webp"
                        width="400"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">{"Real Estate"}</h3>
                    <div className="c-block__content">
                      <div>
                        <div className="c-block__description">
                          {
                            " Property-led experiences that help visitors explore locations and connect with the right team. Featured work includes Renar Homes. "
                          }
                        </div>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="c-block__buttons is-presentational"
                      data-ds-presentational="true"
                      inert
                    >
                      <span
                        className="c-btn -link-v2 -default has-icon icon-right"
                        title="EXPLORE REAL ESTATE WEB DESIGN"
                      >
                        <span className="c-btn__txt">
                          {"EXPLORE REAL ESTATE WEB DESIGN"}
                        </span>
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
                      </span>{" "}
                    </div>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label="https://www.digitalsilk.com/web-design/healthcare-medical/"
                  className="c-block__link"
                  href="https://www.digitalsilk.com/web-design/healthcare-medical/"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt=""
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="292"
                        loading="lazy"
                        src="/assets/images/2026/12/TRC-Healthcare.jpg.webp"
                        width="400"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">{"Healthcare & Medical"}</h3>
                    <div className="c-block__content">
                      <div>
                        <div className="c-block__description">
                          {
                            " Trust-first messaging and clear paths for clinicians and organizations. Featured work includes TRC Healthcare. "
                          }
                        </div>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="c-block__buttons is-presentational"
                      data-ds-presentational="true"
                      inert
                    >
                      <span
                        className="c-btn -link-v2 -default has-icon icon-right"
                        title="EXPLORE HEALTHCARE WEB DESIGN"
                      >
                        <span className="c-btn__txt">
                          {"EXPLORE HEALTHCARE WEB DESIGN"}
                        </span>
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
                      </span>{" "}
                    </div>
                  </div>
                </a>
              </article>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
