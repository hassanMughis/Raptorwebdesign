import styles from "./Portfolio.module.css";

const projects = [
  {
    name: "Acqualina",
    category: "Hospitality",
    image: "/assets/images/2026/07/Acqualina-portfolio-image-new.jpg.webp",
  },
  {
    name: "Northwestern University",
    category: "Education",
    image:
      "/assets/images/2026/07/Northwestern-University-portfolio-image.jpg.webp",
  },
  {
    name: "TRC Healthcare",
    category: "Healthcare",
    image: "/assets/images/2026/07/TRC-Healthcare-portfolio-image.jpg.webp",
  },
  {
    name: "Massimo Motor",
    category: "Automotive",
    image: "/assets/images/2026/07/Massimo-Motor-portfolio-image.png.webp",
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className={styles.section}
      aria-labelledby="portfolio-title"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Selected Work</p>
          <h2 id="portfolio-title">
            Our <strong>Portfolio</strong>
          </h2>
          <p>
            Strategy-led websites and digital experiences built for ambitious
            organizations.
          </p>
        </div>
        <div className={styles.grid}>
          {projects.map((project) => (
            <article className={styles.project} key={project.name}>
              <div className={styles.image}>
                <img
                  src={project.image}
                  alt={project.name + " website portfolio project"}
                  loading="lazy"
                />
              </div>
              <div className={styles.caption}>
                <p>{project.category}</p>
                <h3>{project.name}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
