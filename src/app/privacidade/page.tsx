import type { Metadata } from "next";
import Link from "next/link";

import { site } from "@/data/site";

import styles from "@/components/site/Sections.module.css";

export const metadata: Metadata = {
  title: "Privacidade",
};

export default function PrivacyPage() {
  return (
    <main className={`${styles.container} ${styles.privacy}`}>
      <Link href="/">Voltar ao início</Link>

      <h1 className={styles.sectionTitle}>Privacidade</h1>

      <p className={styles.bodyCopy}>
        O site de {site.name} não utiliza formulários de contato, cadastro, sistema
        próprio de agendamento ou ferramentas de publicidade e análise de visitantes.
      </p>

      <h2>WhatsApp e redes sociais</h2>
      <p className={styles.bodyCopy}>
        Os botões abrem serviços externos em uma nova aba. Ao acessar esses serviços,
        passam a valer as políticas de privacidade das respectivas plataformas.
      </p>

      <h2>Infraestrutura de acesso</h2>
      <p className={styles.bodyCopy}>
        A infraestrutura que disponibiliza este site pode registrar dados técnicos de
        acesso, como endereço IP, data, horário e recurso solicitado.
      </p>
    </main>
  );
}
