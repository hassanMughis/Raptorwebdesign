import NewsletterForm from "./NewsletterForm";

export default function Newsletter() {
  return (
    <div className="newsletter-signup ds-columns">
      <div
        className="ds-columns__inner container"
        style={{
          "--ds-row-gap": "0rem",
          "--ds-columns-count": "2",
          "--grid-template-columns":
            "var(--col1_desktop-fr, 1fr) var(--col2_desktop-fr, 1fr)",
          "--grid-template-columns_tablet": "var(--col1_tablet-fr, 1fr)",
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
                  "--dst--title-fs": "4.8rem",
                  "--dst--title-mb": "0rem",
                  "--dst--subtitle-fs": "3.2rem",
                }}
              >
                <div className="c-heading__title -h2">
                  {"Stay Updated on Our Work"}
                </div>
                <div className="c-heading__sub">
                  {" & Digital Insights to Move Your Business Forward "}
                </div>
              </div>
            </div>
          </div>
          <div className="ds-column c-form-sub">
            <NewsletterForm />
          </div>
        </div>
      </div>
    </div>
  );
}
