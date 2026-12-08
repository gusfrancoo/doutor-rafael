import { whatsappUrl } from "@/data/site";
import { ActionLink } from "@/components/ui/ActionLink";

import styles from "./Sections.module.css";

export function Contact() {
  return (
    <section
      id="contato"
      className={`${styles.container} ${styles.contactSection}`}
      aria-labelledby="contact-title"
    >
      <p className={styles.eyebrow} data-reveal>
        Vamos conversar
      </p>
      <h2 id="contact-title" className={styles.contactTitle} data-reveal>
        Sua história merece atenção.
      </h2>
      <p className={styles.bodyCopy} data-reveal>
        Entre em contato para saber mais sobre o atendimento, consultar horários e
        solicitar o agendamento da sua consulta.
      </p>
      <div className={styles.contactActions} data-reveal>
        <ActionLink href={whatsappUrl} external>
          Agendar consulta
        </ActionLink>
        <p className={styles.editorialNote}>
          O agendamento será confirmado durante a conversa.
        </p>
      </div>
    </section>
  );
}
