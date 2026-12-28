import styles from "./AgencySections.module.css";

const assets = "/assets/torque/";
const partners = ["True Corners", "Alpaca", "CoinCloud", "Acutrack", "SunJoy"];

export function Partners() {
  return (
    <section className={styles.partners} aria-labelledby="partners-title">
      <div className={styles.wrap}>
        <h2 className={styles.eyebrow} id="partners-title">
          Our Partners
        </h2>
        <div className={styles.logos}>
          {partners.map((name, i) => (
            <img
              key={name}
              alt={name}
              loading="lazy"
              src={assets + "cl-" + [2, 4, 5, 6, 7][i] + ".svg"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const services = [
  [
    "Logo & Graphic Design",
    "Create a recognizable brand with distinctive logos, compelling graphics, and visuals that communicate your business personality.",
    "M4 20l3-9 10-9 5 5-10 10z M7 11l5 6 M15 4l5 5",
  ],
  [
    "Web & CMS Development",
    "Custom-built websites and flexible content management systems designed for usability, performance, and future expansion.",
    "M2 4h20v16H2z M2 8h20 M9 12l-2 2 2 2 M15 12l2 2-2 2",
  ],
  [
    "Mobile App Development",
    "Intuitive iOS and Android applications that connect your business with customers through seamless mobile experiences.",
    "M6 2h12v20H6z M10 5h4 M11 19h2",
  ],
  [
    "Video Animation",
    "Bring complex ideas to life through engaging animated videos, creative storytelling, and purposeful motion graphics.",
    "M2 5h14v14H2z M16 10l6-4v12l-6-4z M7 9l4 3-4 3z",
  ],
  [
    "Digital Marketing",
    "Reach the right audience through targeted SEO, social media campaigns, and performance-focused marketing strategies.",
    "M3 20h18 M5 17v-4 M11 17V9 M17 17V6 M3 9l7-6 4 2 6-4",
  ],
  [
    "Brand Identity",
    "Establish a consistent visual identity with carefully crafted brand guidelines, typography, color palettes, and marketing collateral.",
    "M3 3h8v8H3z M14 3h7v8h-7z M3 14h8v7H3z M17.5 14l4 3.5-4 4-4-4z",
  ],
];

export function ServiceDirectory({ onSelect }) {
  return (
    <section id="digital-services" className={styles.directory}>
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>Our Expertise</p>
        <h2 className={styles.title}>
          Digital Solutions <strong>for Every Stage of Business</strong>
        </h2>
        <div className={styles.services}>
          {services.map(([name, description, icon]) => (
            <button
              type="button"
              key={name}
              onClick={() => onSelect(name)}
              aria-label={"Request a quote for " + name}
            >
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinejoin="round"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d={icon} />
              </svg>
              <span>{name}</span>
              <small>{description}</small>
              <b aria-hidden="true">↗</b>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutAgency() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.wrap}>
        <div className={styles.photo}>
          <img
            loading="lazy"
            src={assets + "about-service-1.jpg"}
            alt="A website design displayed on a laptop"
          />
        </div>
        <div>
          <p className={styles.eyebrow}>About Us</p>
          <h2 className={styles.title}>
            How We Build <strong>Startup Brands</strong>
          </h2>
          <p>
            Raptorwebdesign brings designers, developers and marketers together
            to take your business from its first logo to its first online sale.
          </p>
          <dl>
            <dt>Design & development</dt>
            <dd>
              We plan the pages and features customers need to book, buy or get
              in touch.
            </dd>
            <dt>Audience research</dt>
            <dd>
              We study what your customers search for and how they compare their
              options.
            </dd>
            <dt>Campaign performance</dt>
            <dd>
              We track which campaigns lead to inquiries and sales, then refine
              the pages behind them.
            </dd>
          </dl>
          <a className={styles.action} href="#quote">
            Get a Quote <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function CustomerExperience() {
  return (
    <section className={styles.experience}>
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>Customer Experience</p>
        <h2 className={styles.title}>
          Make It Easy to <strong>Take the Next Step</strong>
        </h2>
        <p>
          Show us where customers leave your site. We’ll help simplify the path
          from the first visit to a booking, purchase or inquiry.
        </p>
        <a className={styles.action} href="#contact">
          Contact Us <span>→</span>
        </a>
      </div>
    </section>
  );
}

export function GrowthBanner() {
  return (
    <section className={styles.growth}>
      <div className={styles.wrap}>
        <div>
          <p className={styles.eyebrow}>Your Next Milestone</p>
          <h2 className={styles.title}>
            Ready to <strong>Grow Digitally?</strong>
          </h2>
          <p>
            Review website, eCommerce and marketing solutions based on your
            budget, requirements and ongoing post-launch support needs.
          </p>
          <a className={styles.action} href="#packages">
            View Pricing <span>→</span>
          </a>
        </div>
        <img
          src={assets + "stick1.png"}
          loading="lazy"
          alt="Takeaway coffee and food packaging with a matching brand design"
        />
      </div>
    </section>
  );
}

const metrics = [
  ["26", "Packages"],
  ["5", "Service categories"],
  ["6", "Website plans"],
  ["4", "E-store plans"],
];
export function AgencyNumbers() {
  return (
    <section className={styles.numbers}>
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>Raptorwebdesign by the Numbers</p>
        <h2 className={styles.title}>
          <strong>Compare</strong> Your Options
        </h2>
        <dl>
          {metrics.map(([number, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{number}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Consultation() {
  return (
    <section className={styles.consult}>
      <div className={styles.wrap}>
        <div>
          <p className={styles.eyebrow}>Free Consultation</p>
          <h2 className={styles.title}>
            Let’s Talk <strong>About Your Project</strong>
          </h2>
        </div>
        <div className={styles.consultActions}>
          <a href="#quote" className={styles.action}>
            Get a Quote <span>&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
