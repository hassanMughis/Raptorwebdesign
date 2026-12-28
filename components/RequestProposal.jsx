export default function RequestProposal() {
  return (
    <div
      className="dst-wrapper is-embed container-fluid wp-block-ds-blocks-dst-wrapper"
      data-ds-embed-wrapper="true"
    >
      <div className="dst-wrapper__inner">
        <div
          className="heading-cta container gt-custom gb-custom dst-heading text-left text-center-mobile is-style-colors-inverted dst-heading-v2 items-center wp-block-ds-blocks-c-heading"
          style={{
            "--gt-custom": "6rem",
            "--gt-custom-mobile": "3rem",
            "--gb-custom": "6rem",
            "--gb-custom-mobile": "3rem",
            "--heading-ratio": "70%",
            "--heading-gap": "3rem",
          }}
        >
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
