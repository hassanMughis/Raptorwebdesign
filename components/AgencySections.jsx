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
    "Logo concepts, illustrations and graphics for print and digital use.",
    "M4 20l3-9 10-9 5 5-10 10z M7 11l5 6 M15 4l5 5",
  ],
  [
    "Web & CMS Development",
    "Responsive websites and online stores your team can update.",
    "M2 4h20v16H2z M2 8h20 M9 12l-2 2 2 2 M15 12l2 2-2 2",
  ],
  [
    "Mobile Apps",
    "Product flows, screen designs and development for iOS and Android.",
    "M6 2h12v20H6z M10 5h4 M11 19h2",
  ],
  [
    "Video Animation",
    "Scripts, storyboards, voiceovers and animation for product launches.",
    "M2 5h14v14H2z M16 10l6-4v12l-6-4z M7 9l4 3-4 3z",
  ],
  [
    "Digital Marketing",
    "Search optimization, social campaigns and reputation management.",
    "M3 20h18 M5 17v-4 M11 17V9 M17 17V6 M3 9l7-6 4 2 6-4",
  ],
  [
    "Brand Identity",
    "Visual guidelines, stationery and marketing materials for your brand.",
    "M3 3h8v8H3z M14 3h7v8h-7z M3 14h8v7H3z M17.5 14l4 3.5-4 4-4-4z",
  ],
];

export function ServiceDirectory({ onSelect }) {
  return (
    <section id="digital-services" className={styles.directory}>
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>Our Services</p>
        <h2 className={styles.title}>
          Digital Services <strong>for Startups</strong>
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
            Web Design Torque brings designers, developers and marketers
            together to take your business from its first logo to its first
            online sale.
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
          <p className={styles.eyebrow}>Growing Your Business</p>
          <h2 className={styles.title}>
            Ready to <strong>Expand Online?</strong>
          </h2>
          <p>
            Compare website, store and marketing packages by budget, features
            and the support you need after launch.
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

// Figures published on Web Design Torque's homepage.
const metrics = [
  ["168,400+", "Satisfied customers"],
  ["171,700+", "Completed projects"],
  ["370+", "Cups of coffee"],
  ["1,640+", "Daily visits"],
];

export function AgencyNumbers() {
  return (
    <section className={styles.numbers}>
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>Web Design Torque by the Numbers</p>
        <h2 className={styles.title}>
          <strong>200+ Years</strong> of Combined Experience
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
          <div className={styles.links}>
            <a href="tel:+18775144860">(877) 514-4860</a>
            <a href="mailto:support@webdesigntorque.com">
              support@webdesigntorque.com
            </a>
          </div>
        </div>
        <div className={styles.consultActions}>
          <a href="#quote" className={styles.action}>
            Get a Quote <span>&rarr;</span>
          </a>
          <img
            loading="lazy"
            src={assets + "pay.png"}
            alt="Payment methods at Web Design Torque include Visa, Mastercard, Discover, American Express and wire transfer"
          />
        </div>
      </div>
    </section>
  );
}
