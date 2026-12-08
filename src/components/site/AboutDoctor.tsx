import { site } from "@/data/site";
import { DoctorPhoto } from "@/components/ui/DoctorPhoto";

import styles from "./Sections.module.css";

export function AboutDoctor() {
  return (
    <section id="sobre" className={styles.aboutSection} aria-labelledby="about-title">
      <div className={`${styles.container} ${styles.aboutGrid}`}>
        <div className={styles.aboutPhoto} data-reveal>
          <DoctorPhoto variant="editorial" photo={site.photos.about} />
        </div>

        <div className={styles.aboutCopy} data-reveal>
          <p className={styles.eyebrow}>Sobre o médico</p>
          <h2 id="about-title" className={styles.sectionTitle}>
            {site.about.title}
          </h2>

          {site.about.paragraphs.map((paragraph) => (
            <p className={styles.bodyCopy} key={paragraph}>
              {paragraph}
            </p>
          ))}

          <dl className={styles.credentials}>
            {site.about.credentials.map((credential) => (
              <div key={credential.label}>
                <dt>{credential.label}</dt>
                <dd>{credential.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
