import { site, whatsappUrl } from "@/data/site";
import { ActionLink } from "@/components/ui/ActionLink";

import styles from "./Sections.module.css";

export function ConsultationSteps() {
  return (
    <section
      id="atendimento"
      className={styles.consultationSection}
      aria-labelledby="consultation-title"
    >
      <div className={`${styles.container} ${styles.section}`}>
        <div className={styles.narrowHeading} data-reveal>
          <p className={styles.eyebrow}>Como funciona a consulta</p>
          <h2 id="consultation-title" className={styles.sectionTitle}>
            Clareza em cada etapa.
          </h2>
          <p className={styles.bodyCopy}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Um espaço para
            conversar, compreender e pensar nos próximos passos.
          </p>
        </div>

        <div className={styles.stepsGrid}>
          {site.steps.map((step) => (
            <article className={styles.step} key={step.title} data-reveal>
              <h3>{step.title}</h3>
              <p className={styles.bodyCopy}>{step.description}</p>
            </article>
          ))}
        </div>

        <div className={styles.consultationAction} data-reveal>
          <ActionLink href={whatsappUrl} external>
            Agendar consulta
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
