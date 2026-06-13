import { Button } from "./Button";
import styles from "./CTASection.module.css";

interface CTASectionProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}

export function CTASection({
  eyebrow = "Spremni za sledeći korak?",
  title,
  highlight,
  text,
  primary,
  secondary,
}: CTASectionProps) {
  return (
    <section className={styles.section}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.content}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h2 className={styles.title}>
          {title} {highlight && <span>{highlight}</span>}
        </h2>
        <p className={styles.text}>{text}</p>
        <div className={styles.actions}>
          <Button href={primary.href} size="large" withArrow>
            {primary.label}
          </Button>
          {secondary && (
            <Button href={secondary.href} variant="secondary" size="large">
              {secondary.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
