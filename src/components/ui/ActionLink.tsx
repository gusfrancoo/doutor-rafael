import type { ReactNode } from "react";

import styles from "./ActionLink.module.css";

type ActionLinkProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "light";
  external?: boolean;
};

export function ActionLink({
  children,
  href,
  variant = "primary",
  external = false,
}: ActionLinkProps) {
  return (
    <a
      className={`${styles.link} ${styles[variant]}`}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={
        external && typeof children === "string"
          ? `${children} (abre em nova aba)`
          : undefined
      }
    >
      {children}
    </a>
  );
}
