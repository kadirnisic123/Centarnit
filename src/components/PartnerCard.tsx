import type { Partner, Startup } from "@/types";
import styles from "./PartnerCard.module.css";

interface PartnerCardProps {
  item: Partner | Startup;
}

function initials(name: string) {
  return name
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function PartnerCard({ item }: PartnerCardProps) {
  const sector = "sector" in item ? item.sector : undefined;

  return (
    <article className={styles.card}>
      <span className={styles.logo} aria-hidden="true">
        {initials(item.name)}
      </span>
      <div>
        <h3 className={styles.name}>{item.name}</h3>
        {sector && <p className={styles.sector}>{sector}</p>}
      </div>
      <p className={styles.description}>{item.description}</p>
      {item.url && (
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          Poseti sajt
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </a>
      )}
    </article>
  );
}
