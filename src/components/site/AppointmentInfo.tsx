import { site } from "@/data/site";

import styles from "./Sections.module.css";

export function AppointmentInfo() {
  return (
    <section
      id="informacoes"
      className={`${styles.container} ${styles.section} ${styles.appointmentGrid}`}
      aria-labelledby="appointment-title"
    >
      <div data-reveal>
        <p className={styles.eyebrow}>Informações do atendimento</p>
        <h2 id="appointment-title" className={styles.sectionTitle}>
          O próximo passo,
          <br />
          com tranquilidade.
        </h2>
        <p className={styles.bodyCopy}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent vitae justo ac
          sapien dignissim consequat.
        </p>
      </div>

      <dl className={styles.appointmentDetails}>
        {site.appointment.map((item) => (
          <div key={item.label} data-reveal>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
