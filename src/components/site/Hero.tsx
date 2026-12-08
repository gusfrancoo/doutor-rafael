import { site, whatsappUrl } from "@/data/site";
import { ActionLink } from "@/components/ui/ActionLink";
import { DoctorPhoto } from "@/components/ui/DoctorPhoto";

import styles from "./Sections.module.css";

export function Hero() {
  return (
    <section
      className={`${styles.container} ${styles.hero}`}
      aria-labelledby="hero-title"
    >
      <div className={styles.heroCopy} data-reveal>
        <p className={styles.eyebrow}>{site.hero.eyebrow}</p>
        <h1 id="hero-title" className={styles.heroTitle}>
          {site.hero.title}
        </h1>
        <p className={styles.lead}>{site.hero.description}</p>

        <div className={styles.actions}>
          <ActionLink href={whatsappUrl} external>
            Agendar consulta
          </ActionLink>
          <a className={styles.textLink} href="#atendimento">
            Conheça o atendimento
          </a>
        </div>
      </div>

      <div className={styles.heroPhoto} data-reveal>
        <DoctorPhoto photo={site.photos.presentation} priority />
      </div>
    </section>
  );
}
