import { site } from "@/data/site";

import styles from "./Sections.module.css";

export function CareAreas() {
  return (
    <section
      id="cuidados"
      className={`${styles.container} ${styles.section}`}
      aria-labelledby="care-title"
    >
      <div className={styles.splitHeading} data-reveal>
        <div>
          <p className={styles.eyebrow}>Como posso ajudar</p>
          <h2 id="care-title" className={styles.sectionTitle}>
            O cuidado começa
            <br />
            por entender você.
          </h2>
        </div>
        <p className={styles.bodyCopy}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cada história traz um
          ponto de partida, uma rotina e um novo olhar.
        </p>
      </div>

      <div className={styles.careList}>
        {site.careAreas.map((area) => (
          <article className={styles.careRow} key={area.title} data-reveal>
            <h3>{area.title}</h3>
            <p className={styles.bodyCopy}>{area.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
