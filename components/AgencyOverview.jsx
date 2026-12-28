import styles from "./AgencyOverview.module.css";

export default function AgencyOverview() {
  return (
    <div className="dst-wrapper is-style-colors-inverted container-fluid px-0 gt wp-block-ds-blocks-dst-wrapper">
      <div
        className="c-bg"
        style={{ "--dst--bg-layer": "var(--dst--secondary-color1)" }}
      />{" "}
      <div className="dst-wrapper__inner">
        <div
          style={{ paddingBottom: "clamp(48px,5vw,80px)" }}
          className={`dst-cards cards-v5 container gt-s wp-block-ds-blocks-c-cards ${styles.cards}`}
        >
          <div
            className="dst-cards__grid text-left media-cover media-cover-mobile r-none r-16x9-mobile is-horizontal align-center has-media-radius"
            style={{
              "--l-block__col": "1",
              "--l-block__padding-block": "1rem",
              "--l-block__padding-inline": "0",
              "--c-block__gap": "1.5rem",
              "--c-block__title-fs": "var(--dst--h4-fs)",
              "--c-block__title-fsM": "var(--dst--h4-fsM)",
              "--c-block__title-fw": "var(--dst--h4-fw)",
              "--c-block__title-ff": "var(--dst--h4-ff)",
              "--c-block__title-lh": "var(--dst--h4-lh)",
              "--c-block__title-ls": "var(--dst--h4-ls)",
              "--c-block__title-tt": "var(--dst--h4-tt)",
              "--c-block__title-color": "var(--dst--base-heading-color)",
              "--c-block__text-lc": "4",
              "--c-block__tagline-fs": "var(--dst--tagline-fs)",
              "--c-block__tagline-fsM": "var(--dst--tagline-fsM)",
              "--c-block__tagline-fw": "var(--dst--tagline-fw)",
              "--c-block__tagline-ls": "var(--dst--tagline-ls)",
              "--c-block__tagline-tt": "var(--dst--tagline-tt)",
              "--c-block__tagline-color": "var(--dst--base-heading-color)",
            }}
          >
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <div className="container-fluid px-0 dst-heading text-left text-left-mobile wp-block-ds-blocks-c-heading">
                <div
                  className="c-heading"
                  style={{ "--dst--subtitle-lh": "1.6" }}
                >
                  <h2 className="c-heading__title -h2">
                    {"A Web Design Agency "}
                    <strong>{"Built for Business Growth"}</strong>
                  </h2>
                  <div className="c-heading__sub">
                    {
                      "At Raptor Web Design, every project starts with understanding your business, your audience, and your ambitions. We combine creative direction, user-focused design, development, and digital marketing to deliver solutions that serve a clear business purpose, with transparent communication from concept to launch."
                    }
                  </div>
                </div>
                <a
                  style={{ marginTop: "24px" }}
                  className="c-btn -secondary -default"
                  href="#packages"
                >
                  <span className="c-btn__txt">Compare Our Packages</span>
                </a>
              </div>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label="Brand identity"
                  className="c-block__link"
                  href="#services"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt="Branding solutions"
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="218"
                        loading="lazy"
                        src="/assets/images/2026/12/cards-v5-branding.png.webp"
                        width="400"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">
                      <strong>{"Brand Identity"}</strong>
                      {" That Sets You Apart"}
                    </h3>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label="Custom web design"
                  className="c-block__link"
                  href="#services"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt=""
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="285"
                        loading="lazy"
                        src="/assets/images/2026/12/cards-v5-web-design.png.webp"
                        width="400"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">
                      <strong>{"Custom Web Design"}</strong>
                      {" That Converts Visitors"}
                    </h3>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label="eCommerce development"
                  className="c-block__link"
                  href="#services"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt=""
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="300"
                        loading="lazy"
                        src="/assets/images/2026/12/cards-v5-ecommerce.png.webp"
                        width="360"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">
                      <strong>{"eCommerce Development"}</strong>
                      {" That Simplifies Selling"}
                    </h3>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label="Digital Marketing"
                  className="c-block__link"
                  href="#services"
                >
                  <div className="c-block__media" style={{}}>
                    <figure className="c-media c-media__primary">
                      <img
                        alt="Digital marketing solutions"
                        className="c-media__src ewww_webp"
                        decoding="async"
                        height="274"
                        loading="lazy"
                        src="/assets/images/2026/12/cards-v5-marketing.png.webp"
                        width="400"
                      />{" "}
                    </figure>
                  </div>
                  <div className="c-block__body">
                    <h3 className="c-block__title">
                      <strong>{"Digital Marketing"}</strong>
                      {" That Expands Your Reach"}
                    </h3>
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
