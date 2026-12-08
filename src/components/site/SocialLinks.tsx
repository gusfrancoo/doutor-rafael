import { socialLinks } from "@/data/site";

import styles from "./SocialLinks.module.css";

type SocialLinksProps = {
  centered?: boolean;
  variant?: "default" | "footer";
};

export function SocialLinks({ centered = false, variant = "default" }: SocialLinksProps) {
  return (
    <nav
      className={`${styles.links} ${centered ? styles.centered : ""} ${variant === "footer" ? styles.footer : ""}`}
      aria-label="Redes sociais"
    >
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.label} (abre em nova aba)`}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
