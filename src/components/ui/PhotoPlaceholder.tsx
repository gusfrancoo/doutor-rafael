import styles from "./PhotoPlaceholder.module.css";

type PhotoPlaceholderProps = {
  label: string;
  variant?: "portrait" | "editorial";
};

export function PhotoPlaceholder({ label, variant = "portrait" }: PhotoPlaceholderProps) {
  return (
    <figure className={`${styles.frame} ${styles[variant]}`}>
      <div className={styles.content}>
        <svg aria-hidden="true" className={styles.icon} viewBox="0 0 48 48" fill="none">
          <rect x="5" y="8" width="38" height="32" rx="5" />
          <circle cx="17" cy="19" r="4" />
          <path d="m7 35 11-10 8 7 6-5 9 8" />
        </svg>

        <figcaption className={styles.caption}>{label}</figcaption>
      </div>
    </figure>
  );
}
