import NewsletterForm from "./NewsletterForm";

export default function NewsletterPopup() {
  return (
    <div
      className="dst-floating-popup is-position-bottom-center wp-custom-css-0da8f06d wp-block-ds-blocks-ds-floating-popup wp-block-hidden-mobile has-custom-css"
      data-cookie-duration-days="365"
      data-cookie-name="dst_floating_popup_hide"
      data-ds-floating-popup=""
      data-fallback-seconds="20"
      data-scroll-threshold="70"
      hidden
    >
      <button
        aria-label="Close popup"
        className="dst-floating-popup__close"
        data-ds-floating-popup-close=""
        type="button"
      />
      <div className="dst-floating-popup__content">
        <div className="ds-columns">
          <div
            className="ds-columns__inner container"
            style={{
              "--ds-row-gap": "0rem",
              "--ds-row-gap-tablet": "0rem",
              "--ds-columns-count": "2",
              "--grid-template-columns":
                "var(--col1_desktop-fr, 1fr) var(--col2_desktop-fr, 1fr)",
              "--grid-template-columns_tablet":
                "var(--col1_tablet-fr, 1fr) var(--col2_tablet-fr, 1fr)",
              "--grid-template-columns_mobile": "var(--col1_mobile-fr, 1fr)",
              "--ds-columns-count_mobile": "1",
            }}
          >
            <div className="ds-row items-center">
              <div className="ds-column">
                <div className="container px-0 dst-heading text-right text-center-mobile wp-block-ds-blocks-c-heading">
                  <div
                    className="c-heading"
                    style={{
                      "--dst--title-fs": "3.6rem",
                      "--dst--title-fw": "800",
                      "--dst--title-ls": "0.02em",
                      "--dst--title-mb": "0rem",
                      "--dst--subtitle-fs": "2.5rem",
                      "--dst--subtitle-fsM": "19px",
                    }}
                  >
                    <div className="c-heading__title -h2">
                      {"Get Our Latest Projects"}
                    </div>
                    <div className="c-heading__sub">
                      {" & Digital Trends to Grow Your Brand "}
                    </div>
                  </div>
                </div>
              </div>
              <div className="ds-column">
                <NewsletterForm />
                <div
                  className="dst-simple-text container-fluid gt-custom wp-block-ds-blocks-simple-text"
                  style={{
                    "--gt-custom": "1rem",
                    "--gt-custom-mobile": "1rem",
                  }}
                >
                  <div className="dst-simple-text__inner is-wysiwyg">
                    <p
                      className="has-secondary-1-color has-text-color has-link-color wp-elements-6 wp-block-paragraph"
                      style={{ fontSize: "1.8rem" }}
                    >
                      {"Stay inspired with our newest launches & insights"}
                    </p>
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
