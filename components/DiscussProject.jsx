export default function DiscussProject() {
  return (
    <div
      className="dst-wrapper is-embed container wp-block-ds-blocks-dst-wrapper"
      data-ds-embed-wrapper="true"
    >
      <div className="dst-wrapper__inner">
        <div
          className="heading-cta container gt-custom gb-custom mt mb dst-heading text-left text-center-mobile dst-heading-v2 items-center wp-block-ds-blocks-c-heading"
          style={{
            "--gt-custom": "7rem",
            "--gt-custom-mobile": "3rem",
            "--gb-custom": "7rem",
            "--gb-custom-mobile": "3rem",
            "--heading-ratio": "70%",
            "--heading-gap": "3rem",
          }}
        >
          <div className="c-decoration">
            <div
              className="c-decoration__item"
              style={{
                "--c-decoration-position-desktop-left": "51%",
                "--c-decoration-position-desktop-top": "87%",
                "--c-decoration-transform-desktop":
                  "translate(calc(-1 * 50%), calc(-1 * 50%))",
                "--c-decoration-display-desktop": "block",
                "--c-decoration-size-desktop": "cover",
              }}
            >
              <img
                alt="Decoration"
                className="ewww_webp"
                decoding="async"
                loading="lazy"
                src="/assets/images/2026/12/home-hero-ovarlay.png.webp"
              />
            </div>
          </div>{" "}
          <div
            className="c-heading"
            style={{
              "--dst--pretitle-fs": "var(--dst--base-text-size)",
              "--dst--pretitle-color": "var(--dst--secondary-color3)",
              "--dst--title-fw": "700",
              "--dst--title-lh": "1.2",
              "--dst--title-ls": "-0.03em",
              "--dst--title-mb": "0rem",
              "--dst--subtitle-lh": "1.6",
            }}
          >
            <div className="c-heading__title -h2">
              {"Ready to discuss your project?"}
            </div>
          </div>
          <div className="c-heading__description is-wysiwyg desc-text-right">
            <div
              className="dst-button-group c-block__btn is-horizontal m-text-center gt-custom wp-block-ds-blocks-button-group"
              style={{
                "--gap": "10px",
                "--gt-custom": "0px",
                "--gt-custom-mobile": "3rem",
              }}
            >
              <a
                className="c-btn -secondary -default has-icon icon-right"
                href="https://www.digitalsilk.com/request-a-quote/"
                title="Request a Quote"
              >
                <span className="c-btn__txt">{"Request a Quote"}</span>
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
      </div>
    </div>
  );
}
