"use client";

import { useEffect, useRef, useState } from "react";

import { site, whatsappUrl } from "@/data/site";
import { ActionLink } from "@/components/ui/ActionLink";

import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => document.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <a className={styles.brand} href="#inicio" aria-label={`${site.name} — início`}>
          <span className={styles.name}>{site.name}</span>
        </a>

        <nav className={styles.desktopNavigation} aria-label="Navegação principal">
          {site.navigation.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.desktopContact}>
          <ActionLink href={whatsappUrl} variant="light" external>
            Agendar consulta
          </ActionLink>
        </div>

        <button
          ref={menuButton}
          className={styles.menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Fechar" : "Menu"}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={styles.mobileNavigation}
        aria-label="Navegação no celular"
        hidden={!menuOpen}
      >
        {[...site.navigation, { label: "Contato", href: "#contato" }].map((item) => (
          <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agendar consulta (abre em nova aba)"
          onClick={() => setMenuOpen(false)}
        >
          Agendar consulta
        </a>
      </nav>
    </header>
  );
}
