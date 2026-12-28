export default function Testimonials() {
  return (
    <section
      style={{
        backgroundImage:
          "linear-gradient(#020616, transparent 22%), var(--testimonial-background)",
      }}
      className="dst-wrapper dst-testimonials-wrap container-fluid gt-l gb-l wp-block-ds-blocks-dst-wrapper"
    >
      <div className="c-bg" style={{ "--dst--bg-layer": "#00031f" }} />{" "}
      <div className="dst-wrapper__inner">
        <div className="container gb-s dst-heading text-center text-center-mobile wp-block-ds-blocks-c-heading">
          <div
            className="c-heading"
            style={{
              "--dst--pretitle-fs": "var(--dst--smaller-text-size)",
              "--dst--pretitle-ls": "0.14em",
              "--dst--pretitle-color": "var(--dst--secondary-color3)",
            }}
          >
            <div className="c-heading__pre">{"Client Reviews"}</div>
            <h2 className="c-heading__title -h2">{"What Our Clients Say"}</h2>
          </div>
        </div>
        <div className="dst-testimonial-quote container px-0 wp-block-ds-blocks-dst-testimonial-quote">
          <div
            className="dst-testimonial-quote__inner has-quote-icon"
            style={{
              "--avatar-size": "8rem",
              "--avatar-radius": "0rem",
              "--pre-quote-title-fs": "2rem",
              "--pre-quote-title-fsM": "1.6rem",
              "--pre-quote-title-fw": "600",
              "--pre-quote-title-tt": "uppercase",
              "--quote-fs": "3.6rem",
              "--quote-fsM": "2.4rem",
              "--quote-fw": "600",
              "--quote-lh": "1.3",
            }}
          >
            <div className="c-block l-testimonials">
              <div className="c-block__media">
                <figure className="c-media c-media__primary">
                  <img
                    alt="Vikram Dewani image"
                    className="c-media__src ewww_webp"
                    decoding="async"
                    height="509"
                    loading="lazy"
                    src="/assets/images/2026/07/Northwestern-University-portfolio-image.jpg.webp"
                    width="705"
                  />
                </figure>
              </div>
              <div className="c-block__text">
                <blockquote className="c-quote">
                  <div className="c-quote__text">
                    <p>
                      {
                        "From SEO to a better-performing and well-laid-out UX, Digital Silk excelled at all the goals that were set out for our project. Overall, we had a very pleasant experience working with Digital Silk."
                      }
                    </p>
                  </div>
                  <div
                    aria-label="5 out of 5 stars"
                    className="c-quote__rating"
                    role="img"
                  />
                  <div className="c-quote__footer">
                    <ul className="c-quote__categories"></ul>
                    <div className="c-quote__profile">
                      <div className="c-quote__photo">
                        <img
                          alt="Vikram Dewani, Northwestern University, Digital Silk Client"
                          className="attachment-full size-full ewww_webp"
                          decoding="async"
                          height="460"
                          loading="lazy"
                          src="/assets/images/2026/06/Vikram-Dewani-1.jpg.webp"
                          width="350"
                        />{" "}
                      </div>
                      <div className="c-quote__author">
                        <div className="c-quote__company">
                          {"Northwestern University"}
                        </div>
                        <div className="c-quote__name">{" Vikram Dewani "}</div>
                      </div>
                    </div>
                    <a
                      className="c-quote__source-link c-btn -small has-icon icon-right"
                      href="https://www.digitalsilk.com/digital-silk-reviews/"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <span className="c-btn__txt">{"View All Reviews"}</span>
                      <span className="c-btn__ico">
                        <svg
                          aria-hidden="true"
                          className="icon icon-lib-icon-external"
                          height="30"
                          role="img"
                          width="30"
                        >
                          <use xlinkHref="#lib-icon-external" />
                        </svg>
                      </span>
                    </a>
                  </div>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
        <div className="dst-cards dst-reviews container wp-block-ds-blocks-c-cards">
          <div
            className="dst-cards__grid text-left media-contain media-contain-mobile r-none r-none-mobile is-horizontal align-center"
            style={{
              "--l-block__col": "3",
              "--l-block__col-tablet": "1",
              "--l-block__col-mobile": "1",
              "--l-block__padding-block": "1rem",
              "--l-block__padding-inline": "3rem",
              "--c-block__gap": "1.5rem",
              "--c-block__title-fs": "var(--dst--h4-fs)",
              "--c-block__title-fsM": "var(--dst--h4-fsM)",
              "--c-block__title-fw": "var(--dst--h4-fw)",
              "--c-block__title-ff": "var(--dst--h4-ff)",
              "--c-block__title-lh": "var(--dst--h4-lh)",
              "--c-block__title-ls": "var(--dst--h4-ls)",
              "--c-block__title-tt": "var(--dst--h4-tt)",
              "--c-block__title-color": "var(--dst--base-heading-color)",
              "--c-block__text-fs": "var(--dst--base-text-size)",
              "--c-block__text-fsM": "11px",
              "--c-block__text-lc": "4",
              "--c-block__tagline-fs": "5rem",
              "--c-block__tagline-fsM": "5rem",
              "--c-block__tagline-fw": "600",
              "--c-block__ratio": "35%",
            }}
          >
            <div className="dst-cards__item wp-block-ds-blocks-c-card-item">
              <article className="c-block dst-card">
                <div className="c-block__media" style={{}}>
                  <figure className="c-media c-media__primary">
                    <img
                      alt=""
                      className="c-media__src"
                      decoding="async"
                      height="47"
                      loading="eager"
                      src="/assets/images/2026/10/google-logo.webp"
                      width="143"
                    />{" "}
                  </figure>
                </div>
                <div className="c-block__body">
                  <div className="c-block__tagline">
                    <span>{"4.9"}</span>
                  </div>
                  <div className="c-block__content">
                    <div>
                      <div className="c-block__description">
                        {" 56 reviews "}
                      </div>
                    </div>
                  </div>
                  <div className="c-block__buttons">
                    <a
                      className="c-btn -link -small has-icon icon-right"
                      href={
                        "https://www.google.com/search?hl=en-US&gl=us&q=Digital+Silk,+17975+Collins+Ave+Suite+3401,+Sunny+Isles+Beach,+FL+33160&ludocid=16925743728708501917&lsig=AB86z5U6AfJAbCRf5JfG1GH8KDID#lrd=0x88d9ad864eb9258b:0xeae4523eacf7419d,1,,,,"
                      }
                      rel="nofollow noopener noreferrer"
                      target="_blank"
                      title="VIEW google REVIEWS"
                    >
                      <span className="c-btn__txt">
                        {"VIEW google REVIEWS"}
                      </span>
                      <span className="c-btn__ico">
                        <svg
                          aria-hidden="true"
                          className="icon icon-lib-icon-external"
                          height="30"
                          role="img"
                          width="30"
                        >
                          <use xlinkHref="#lib-icon-external" />
                        </svg>
                      </span>
                      <span aria-hidden="true" className="c-btn__decor" />
                    </a>{" "}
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
                      className="c-media__src"
                      decoding="async"
                      height="128"
                      loading="eager"
                      src="/assets/images/2026/10/dr-logo.webp"
                      width="65"
                    />{" "}
                  </figure>
                </div>
                <div className="c-block__body">
                  <div className="c-block__tagline">
                    <span>{"4.9"}</span>
                  </div>
                  <div className="c-block__content">
                    <div>
                      <div className="c-block__description">
                        {" 39 reviews "}
                      </div>
                    </div>
                  </div>
                  <div className="c-block__buttons">
                    <a
                      className="c-btn -link -small has-icon icon-right"
                      href="https://www.designrush.com/agency/profile/digital-silk#reviews"
                      rel="nofollow noopener noreferrer"
                      target="_blank"
                      title="VIEW designrush REVIEWS"
                    >
                      <span className="c-btn__txt">
                        {"VIEW designrush REVIEWS"}
                      </span>
                      <span className="c-btn__ico">
                        <svg
                          aria-hidden="true"
                          className="icon icon-lib-icon-external"
                          height="30"
                          role="img"
                          width="30"
                        >
                          <use xlinkHref="#lib-icon-external" />
                        </svg>
                      </span>
                      <span aria-hidden="true" className="c-btn__decor" />
                    </a>{" "}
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
                      className="c-media__src"
                      decoding="async"
                      height="37"
                      loading="eager"
                      src="/assets/images/2026/10/clutch-logo.webp"
                      width="129"
                    />{" "}
                  </figure>
                </div>
                <div className="c-block__body">
                  <div className="c-block__tagline">
                    <span>{"4.9"}</span>
                  </div>
                  <div className="c-block__content">
                    <div>
                      <div className="c-block__description">
                        {" 51 reviews "}
                      </div>
                    </div>
                  </div>
                  <div className="c-block__buttons">
                    <a
                      className="c-btn -link -small has-icon icon-right"
                      href="https://clutch.co/profile/digital-silk#reviews"
                      rel="nofollow noopener noreferrer"
                      style={{ "--dst--btn-icon-size": "2rem" }}
                      target="_blank"
                      title="VIEW CLUTCH REVIEWS"
                    >
                      <span className="c-btn__txt">
                        {"VIEW CLUTCH REVIEWS"}
                      </span>
                      <span className="c-btn__ico">
                        <svg
                          aria-hidden="true"
                          className="icon icon-lib-icon-external"
                          height="30"
                          role="img"
                          width="30"
                        >
                          <use xlinkHref="#lib-icon-external" />
                        </svg>
                      </span>
                      <span aria-hidden="true" className="c-btn__decor" />
                    </a>{" "}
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
