import { site } from "@/data/site";
import { FaqItem } from "@/components/site/FaqItem";

import styles from "./Sections.module.css";

export function Faq() {
  return (
    <section id="duvidas" className={styles.faqSection} aria-labelledby="faq-title">
      <div className={`${styles.container} ${styles.section} ${styles.faqGrid}`}>
        <div data-reveal>
          <p className={styles.eyebrow}>Dúvidas frequentes</p>
          <h2 id="faq-title" className={styles.sectionTitle}>
            Algumas respostas,
            <br />
            antes da conversa.
          </h2>
        </div>

        <div className={styles.questions}>
          {site.questions.map((item) => (
            <FaqItem key={item.question} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
