import agency from "./AgencySections.module.css";
export default function Header() {
  return (
    <header
      className="site-header is-desktop wp-block-ds-blocks-dst-navigation"
      data-sticky="fixed"
    >
      <div className="site-header__top wp-block-ds-blocks-dst-navigation-top wp-block-hidden-mobile wp-block-hidden-tablet">
        <div className="site-header__row container">
          <div
            className={`site-header__col -left wp-block-ds-blocks-dst-navigation-content ${agency.offerColumn}`}
          >
            <a className={agency.logoOffer} href="#digital-services">
              Need a logo? Explore design services &rarr;
            </a>
          </div>
          <div className="site-header__col -right wp-block-ds-blocks-dst-navigation-content">
            <div
              className="nav-main__wrap nav-main__wrap-desktop-collapse js-d-burger-wrap wp-block-ds-blocks-dst-navigation-menu"
              id="desktopnav"
            >
              <nav
                aria-label="Main Navigation"
                className="nav-main"
                role="navigation"
              >
                <ul className="nav-main__links" id="menu-secondary-header-menu">
                  <li
                    className="menu-item menu-item-type-post_type menu-item-object-page menu-item-39945"
                    id="menu-item-39945"
                  >
                    <a href="#about">{"About"}</a>
                  </li>
                  <li
                    className="menu-item menu-item-type-post_type menu-item-object-page menu-item-39948"
                    id="menu-item-39948"
                  >
                    <a href="#services">{"Expertise"}</a>
                  </li>
                  <li
                    className="menu-item menu-item-type-post_type menu-item-object-page menu-item-39949"
                    id="menu-item-39949"
                  >
                    <a href="#contact">{"Contact"}</a>
                  </li>
                </ul>{" "}
              </nav>
            </div>
          </div>
        </div>
      </div>
      <div className="site-header__main wp-block-ds-blocks-dst-navigation-main wp-block-hidden-mobile wp-block-hidden-tablet">
        <div className="site-header__row container">
          <div className="site-header__col -left wp-block-ds-blocks-dst-navigation-content">
            <div
              className="site-header__widget wp-block-ds-blocks-dst-navigation-logo"
              style={{
                "--dst--header-logo-width": "25rem",
                "--dst--header-logo-height": "4rem",
              }}
            >
              <a
                aria-label="Raptorwebdesign home"
                className="site-header__logo skip-lazy"
                data-skip-lazy="1"
                href="#main-content"
              >
                <img
                  src="/assets/brand/raptor.svg"
                  alt="Raptorwebdesign"
                  width="564"
                  height="180"
                  fetchPriority="high"
                  style={{
                    display: "block",
                    width: "auto",
                    height: "clamp(30px, 3vw, 44px)",
                    maxHeight: "none",
                    filter: "none",
                    opacity: 1,
                    visibility: "visible",
                  }}
                />
              </a>
            </div>
          </div>
          <div className="site-header__col -center wp-block-ds-blocks-dst-navigation-content"></div>
          <div className="site-header__col -right wp-block-ds-blocks-dst-navigation-content">
            <button
              aria-controls="desktopnav"
              aria-expanded="false"
              aria-label="Menu"
              className="nav-main__mobile-btn burger-btn js-d-burger-toggle -desktop"
              type="button"
            >
              <span className="d-burger-icon">
                <span className="d-burger-line d-burger-line-1" />
                <span className="d-burger-line d-burger-line-2" />
                <span className="d-burger-line d-burger-line-3" />
              </span>
            </button>
            <div
              className="nav-main__wrap nav-main__wrap-desktop-collapse js-d-burger-wrap wp-block-ds-blocks-dst-navigation-menu"
              id="desktopnav"
            >
              <nav
                aria-label="Main Navigation"
                className="nav-main"
                role="navigation"
              >
                <ul className="nav-main__links" id="menu-primary-menu">
                  {[
                    ["Services", "digital-services"],
                    ["Packages", "packages"],
                    ["Process", "process"],
                  ].map(([name, id]) => (
                    <li className="menu-item" key={id}>
                      <a href={"#" + id}>{name}</a>
                    </li>
                  ))}
                </ul>{" "}
              </nav>
            </div>
            <a
              className="c-btn button-alt1 -small"
              href="#quote"
              title="Work With Us"
            >
              <span className="c-btn__txt">{"Work With Us"}</span>
              <span aria-hidden="true" className="c-btn__decor" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
