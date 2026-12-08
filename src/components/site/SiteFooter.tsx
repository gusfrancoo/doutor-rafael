import Link from "next/link";

import { site } from "@/data/site";
import { SocialLinks } from "./SocialLinks";

import styles from "./Sections.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerTop}>
          <div className={styles.footerIdentity}>
            <a className={styles.footerBrand} href="#inicio">
              {site.name}
            </a>
            <p>
              {site.role}
              {site.registration && <> · {site.registration}</>}
            </p>
          </div>
          <div className={styles.footerSocials}>
            <SocialLinks variant="footer" />
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© {new Date().getFullYear()}. Todos os direitos reservados.</p>
          <span className={styles.footerPrivacyGroup}>
            <span aria-hidden="true">•</span>
            <Link className={styles.footerPrivacy} href="/privacidade/">
              Privacidade
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
