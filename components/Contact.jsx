import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <div
      id="contact"
      style={{ scrollMarginTop: "76px" }}
      className="dst-contact-footer ds-columns gt gb"
    >
      <div className="c-bg">
        {" "}
        <div
          className="c-bg__item -item1"
          style={{
            "--dst--bg-desktop-focal": "50% 50%",
            "--dst--bg-desktop-fixed": "scroll",
            "--dst--bg-desktop-size": "cover",
            "--dst--bg-desktop-width": "auto",
            "--dst--bg-desktop-height": "auto",
          }}
        >
          <picture>
            <source
              media="(min-width: 769px)"
              srcSet="/assets/images/2026/12/footer-contact-form-bg-xl.jpg.webp"
              type="image/webp"
            />
            <source
              media="(min-width: 769px)"
              srcSet="/assets/images/2026/12/footer-contact-form-bg-xl.jpg"
            />
            <source
              media="(max-width: 768px)"
              srcSet="/assets/images/2026/12/footer-contact-form-bg.jpg.webp"
              type="image/webp"
            />
            <source
              media="(max-width: 768px)"
              srcSet="/assets/images/2026/12/footer-contact-form-bg.jpg"
            />
            <img
              alt=""
              className="c-bg__media"
              decoding="async"
              height="852"
              loading="lazy"
              src="/assets/images/2026/12/footer-contact-form-bg-xl.jpg"
              width="1900"
            />
          </picture>
        </div>
      </div>{" "}
      <div
        className="ds-columns__inner container"
        style={{
          "--ds-row-gap": "15rem",
          "--ds-columns-count": "2",
          "--grid-template-columns":
            "var(--col1_desktop-fr, 1fr) var(--col2_desktop-fr, 1fr)",
          "--grid-template-columns_tablet": "var(--col1_tablet-fr, 1fr)",
          "--grid-template-columns_mobile": "var(--col1_mobile-fr, 1fr)",
          "--ds-columns-count_mobile": "1",
        }}
      >
        <div className="ds-row">
          <div className="ds-column">
            <div className="container px-0 gt gb dst-heading text-left text-center-mobile wp-block-ds-blocks-c-heading">
              <div
                className="c-heading"
                style={{
                  "--dst--title-tt": "capitalize",
                  "--dst--title-color": "var(--dst--secondary-color3)",
                  "--dst--subtitle-lh": "1.6",
                }}
              >
                <div className="c-heading__pre">
                  {"TAKE THE DIGITAL SILK ROAD TO"}
                </div>
                <div
                  className="c-heading__title -h2"
                  style={{ color: "var(--dst--secondary-color3)" }}
                >
                  <strong>
                    {"Grow Your"}
                    <br />
                    {"Brand Online"}
                  </strong>
                </div>
              </div>
              <div className="c-heading__description is-wysiwyg">
                <div className="dst-simple-text container-fluid px-0 wp-block-ds-blocks-simple-text">
                  <div className="dst-simple-text__inner is-wysiwyg">
                    <p className="wp-block-paragraph">
                      {"Call us at "}
                      <a href="tel:8002069413">{"(800) 206-9413"}</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="ds-column">
            <div
              className="container px-0 gb-custom dst-heading text-center text-center-mobile wp-block-ds-blocks-c-heading"
              style={{ "--gb-custom": "2rem", "--gb-custom-mobile": "0" }}
            >
              <div
                className="c-heading"
                style={{
                  "--dst--title-fs": "4.5rem",
                  "--dst--title-mb": "1rem",
                  "--dst--subtitle-lh": "1.6",
                }}
              >
                <div className="c-heading__title -h2">
                  {"Start a conversation with us"}
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
