export default function DesignResults() {
  return (
    <section
      className="dst-wrapper is-embed dst-stats-list container-fluid mb-custom wp-block-ds-blocks-dst-wrapper"
      data-ds-embed-wrapper="true"
      style={{ "--mb-custom": "-2rem", "--mb-custom-mobile": "0" }}
    >
      <div className="dst-wrapper__inner">
        <div
          className="dst-simple-text container px-0 gb-custom wp-block-ds-blocks-simple-text"
          style={{ "--gb-custom": "3rem", "--gb-custom-mobile": "2rem" }}
        >
          <div className="dst-simple-text__inner is-wysiwyg">
            <p className="wp-block-paragraph">{"Custom Web Design Results"}</p>
          </div>
        </div>
        <div className="dst-cards is-style-colors-inverted container px-0 wp-block-ds-blocks-c-cards">
          <div
            className="dst-cards__grid text-left media-contain media-contain-mobile r-none r-none-mobile has-media-radius"
            style={{
              "--l-block__col": "3",
              "--l-block__padding-block": "7rem",
              "--l-block__padding-inline": "7.3rem",
              "--c-block__gap": "0rem",
              "--c-block__title-fs": "2.8rem",
              "--c-block__title-fsM": "22px",
              "--c-block__title-lh": "1",
              "--c-block__text-lc": "4",
              "--c-block__tagline-fs": "var(--dst--tagline-fs)",
              "--c-block__tagline-fsM": "var(--dst--tagline-fsM)",
              "--c-block__tagline-fw": "var(--dst--tagline-fw)",
              "--c-block__tagline-ls": "var(--dst--tagline-ls)",
              "--c-block__tagline-tt": "var(--dst--tagline-tt)",
              "--c-block__tagline-color": "var(--dst--base-heading-color)",
              "--c-block__media-radius": "3px",
              "--c-block__media-radius-mobile": "3px",
              "--c-block__body-padding": "1.3rem 0rem 1rem",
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
                      height="241"
                      loading="lazy"
                      src="/assets/images/2026/12/artwork_1-1.png.webp"
                      width="400"
                    />{" "}
                  </figure>
                </div>
                <div className="c-block__body">
                  <div className="c-block__title">
                    <a
                      data-id="52663"
                      data-type="case_studies"
                      href="https://www.digitalsilk.com/case-studies/royal-business-bank/"
                    >
                      {"Royal Business Bank"}
                    </a>
                  </div>
                  <div className="c-block__content">
                    <div>
                      <div className="c-block__description">
                        <strong>{"+49%"}</strong>
                        {"Increase in organic traffic in the first month "}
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
                      height="246"
                      loading="lazy"
                      src="/assets/images/2026/12/artwork_2-1.png.webp"
                      width="400"
                    />{" "}
                  </figure>
                </div>
                <div className="c-block__body">
                  <div className="c-block__title">
                    {"MOD National Lightning"}
                  </div>
                  <div className="c-block__content">
                    <div>
                      <div className="c-block__description">
                        <strong>{"80x"}</strong>
                        {
                          "Organic traffic for commercial lighting supplier MOD "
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
                      height="224"
                      loading="lazy"
                      src="/assets/images/2026/12/artwork_3-1.png.webp"
                      width="400"
                    />{" "}
                  </figure>
                </div>
                <div className="c-block__body">
                  <div className="c-block__title">
                    <a
                      data-id="32487"
                      data-type="case_studies"
                      href="https://www.digitalsilk.com/case-studies/g2-esports/"
                    >
                      {"G2 Esports"}
                    </a>
                  </div>
                  <div className="c-block__content">
                    <div>
                      <div className="c-block__description">
                        <strong>{"250%"}</strong>
                        {"Storefront traffic for the G2 Esports online store "}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
