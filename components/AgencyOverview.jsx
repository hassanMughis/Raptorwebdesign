export default function AgencyOverview() {
  return (
    <div className="dst-wrapper is-style-colors-inverted container-fluid px-0 gt wp-block-ds-blocks-dst-wrapper">
      <div
        className="c-bg"
        style={{ "--dst--bg-layer": "var(--dst--secondary-color1)" }}
      />{" "}
      <div className="dst-wrapper__inner">
        <div className="dst-cards cards-v5 container gt-s wp-block-ds-blocks-c-cards">
          <div aria-hidden="true" className="cards-v5__wordmark" />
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
                    {"Web Design Agency Delivering Custom Solutions"}
                  </h2>
                  <div className="c-heading__sub">
                    {
                      " Our award-winning team handles the full process, including brand strategy, UX design and development integrated with digital marketing and ongoing optimization to grow your brand. Every client gets a dedicated team and consistent updates at each stage. "
                    }
                  </div>
                </div>
                <div className="c-heading__description is-wysiwyg">
                  <div
                    className="custom-media-v4 container-custom container-center px-0 wp-block-ds-blocks-c-media"
                    id="video"
                    style={{ "--l-container-width": "110rem" }}
                  >
                    <div className="container dst-heading text-center text-center-mobile wp-block-ds-blocks-c-heading">
                      <div
                        className="c-heading"
                        style={{ "--dst--subtitle-lh": "1.6" }}
                      >
                        <div className="c-heading__title -h2">
                          {"View Our Work In Action"}
                        </div>
                        <div className="c-heading__sub">
                          {" Watch the one‑minute video "}
                        </div>
                      </div>
                    </div>
                    <div className="dst-media">
                      <a
                        aria-controls="dst_dialog_video_1"
                        aria-haspopup="dialog"
                        aria-label="Play video: Digital-Silk-Showreel-small-with-audio"
                        className="dst-media__primary is-video is-local media- media--tablet media--mobile r- r--tablet r--mobile is-popup"
                        data-ds-dialog-id="dst_dialog_video_1"
                        href="#dst_dialog_video_1"
                        style={{
                          "--c-media__position": "50% 50%",
                          "--c-media__position-tablet": "50% 50%",
                          "--c-media__position-mobile": "50% 50%",
                        }}
                      >
                        <div className="c-video">
                          <div className="c-video__wrap">
                            <video
                              aria-hidden="true"
                              className="c-media__src"
                              data-ds-media-hover-preview=""
                              disablePictureInPicture
                              height="720"
                              loop
                              muted
                              playsInline
                              preload="none"
                              width="1280"
                            ></video>
                            <div className="c-video__controls">
                              <span
                                aria-hidden="true"
                                className="c-video__btn btn-play"
                              ></span>
                            </div>
                          </div>
                        </div>
                      </a>
                      <dialog
                        aria-label="Video"
                        aria-modal="true"
                        className="ds-popup ds-popup--video ds-popup--video-actions"
                        id="dst_dialog_video_1"
                        role="dialog"
                      >
                        <button
                          aria-label="Close"
                          className="ds-popup__close modal-close"
                          type="button"
                        >
                          <svg
                            aria-hidden="true"
                            className="icon icon-lib-icon-x"
                            height="30"
                            role="img"
                            width="30"
                          >
                            <use xlinkHref="#lib-icon-x" />
                          </svg>
                        </button>
                        <div className="ds-popup__content">
                          <div className="c-video">
                            <div className="c-video__wrap js-video-wrap is-video-playing">
                              <video
                                autoPlay
                                className="c-media__src js-video-init"
                                disablePictureInPicture
                                loop
                                muted
                                playsInline
                              ></video>
                              <div className="c-video__controls">
                                <button
                                  className="c-video__btn btn-play is-playing"
                                  title="Play video"
                                  type="button"
                                ></button>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          data-ds-media-share=""
                          data-ds-media-share-error="Unable to copy. Select and copy this link:"
                          data-ds-media-share-success="Video link copied."
                        >
                          <div className="case-studies-video__footer">
                            <button
                              className="case-studies-video__share"
                              data-ds-media-share-url="https://www.digitalsilk.com/watch/our-work-in-design-development-branding-and-marketing/"
                              type="button"
                            >
                              <span>{"Share video link"}</span>
                              <span
                                aria-hidden="true"
                                className="case-studies-video__link-icon"
                              />
                              <span className="case-studies-video__url">
                                {
                                  "www.digitalsilk.com/watch/our-work-in-design-development-branding-and-marketing/"
                                }
                              </span>
                            </button>
                          </div>
                          <p
                            className="case-studies-video__status"
                            data-ds-media-share-status=""
                            role="status"
                          />
                        </div>
                      </dialog>{" "}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label="Branding strategy"
                  className="c-block__link"
                  href="https://www.digitalsilk.com/branding-agency/branding-strategy/"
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
                      <strong>{"Branding Strategies"}</strong>
                      {" To Drive Engagement"}
                    </h3>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label="Custom Web Design"
                  className="c-block__link"
                  href="https://www.digitalsilk.com/web-design/custom-website-design/"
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
                      {" To Drive Conversions"}
                    </h3>
                  </div>
                </a>
              </article>
            </div>
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <a
                  aria-label="Ecommerce"
                  className="c-block__link"
                  href="https://www.digitalsilk.com/web-development/ecommerce-development/"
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
                      {" To Drive Sales"}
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
                  href="https://www.digitalsilk.com/digital-marketing/"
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
                      {" To Drive Growth"}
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
