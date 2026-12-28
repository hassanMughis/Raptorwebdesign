import { useId, useRef, useState } from "react";
import { packages } from "../data/packages";
import styles from "./Packages.module.css";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

function PackageCard({ plan, service, onSelect }) {
  const label = service + " / " + plan.name;
  const dialog = useRef(null);
  const titleId = useId();
  const features = plan.features.map((feature) => (
    <li key={feature}>{feature}</li>
  ));
  const price = (
    <p className={styles.price}>
      {usd.format(plan.price)}
      {plan.monthly && <small> / month</small>}
    </p>
  );

  function startProject() {
    if (dialog.current.open) dialog.current.close();
    onSelect(label);
  }

  return (
    <article className={styles.card}>
      <h3>{plan.name} Package</h3>
      <p className={styles.summary}>{plan.description}</p>
      {price}
      <ul
        className={styles.features}
        tabIndex={0}
        aria-label={label + " features"}
      >
        {features}
      </ul>
      <div className={styles.contact}>
        <span>Speak with us</span>
        <a href="tel:+18775144860">(877) 514-4860</a>
      </div>
      <button
        type="button"
        className={styles.details}
        aria-haspopup="dialog"
        aria-label={"View detail for " + label}
        onClick={() => dialog.current.showModal()}
      >
        View Detail
      </button>
      <button
        type="button"
        aria-label={"Start project with " + label}
        onClick={startProject}
      >
        Start Project <span aria-hidden="true">&rarr;</span>
      </button>
      <dialog ref={dialog} className={styles.modal} aria-labelledby={titleId}>
        <div className={styles.modalHeader}>
          <h3 id={titleId}>{label}</h3>
          <button
            type="button"
            aria-label="Close details"
            onClick={() => dialog.current.close()}
          >
            &times;
          </button>
        </div>
        {price}
        <p className={styles.summary}>{plan.description}</p>
        <ul tabIndex={0} aria-label="All package features">
          {features}
        </ul>
        <button type="button" onClick={startProject}>
          Start Project <span aria-hidden="true">&rarr;</span>
        </button>
      </dialog>
    </article>
  );
}

export default function Packages({ onSelect }) {
  const [category, setCategory] = useState("Website");
  const [channel, setChannel] = useState("ORM");
  const marketing = category === "Digital Marketing";
  const plans = marketing ? packages[category][channel] : packages[category];

  return (
    <section
      id="packages"
      aria-labelledby="packages-title"
      className={`dst-wrapper container-fluid gt gb portfolio-module ${styles.section}`}
    >
      <div className="dst-wrapper__inner">
        <div className="container px-0 gt-s gb-s dst-heading text-center text-center-mobile">
          <div
            className="c-heading"
            style={{
              "--dst--pretitle-ls": "0.19em",
              "--dst--pretitle-color": "var(--dst--secondary-color3)",
              "--dst--title-ls": "-0.03em",
              "--dst--title-mb": "2rem",
            }}
          >
            <div className="c-heading__pre">Service Packages</div>
            <h2 id="packages-title" className="c-heading__title -h2">
              Choose a Plan <strong>That Fits Your Budget</strong>
            </h2>
            <div className="c-heading__sub">
              Select a service to compare prices and see what each package
              includes.
            </div>
          </div>
        </div>
        <div className={styles.tabs} role="group" aria-label="Service category">
          {Object.keys(packages).map((key) => (
            <button
              type="button"
              key={key}
              aria-pressed={category === key}
              onClick={() => setCategory(key)}
            >
              {key}
            </button>
          ))}
        </div>
        {marketing && (
          <div
            className={styles.channels}
            role="group"
            aria-label="Marketing channel"
          >
            {Object.keys(packages[category]).map((key) => (
              <button
                type="button"
                key={key}
                aria-pressed={channel === key}
                onClick={() => setChannel(key)}
              >
                {key}
              </button>
            ))}
          </div>
        )}
        <div className={styles.grid} aria-live="polite">
          {plans.map((plan) => (
            <PackageCard
              key={[category, channel, plan.name].join("-")}
              plan={plan}
              service={marketing ? channel : category}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
