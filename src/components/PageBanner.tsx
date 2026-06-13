import Link from "next/link";
import styles from "./PageBanner.module.css";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle: string;
  current: string;
}

export function PageBanner({
  eyebrow,
  title,
  highlight,
  subtitle,
  current,
}: PageBannerProps) {
  return (
    <section className={styles.banner}>
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.grid} />
        <div className={styles.orb} />
      </div>
      <div className="container">
        <div className={styles.content}>
          <nav className={styles.breadcrumb} aria-label="Putanja">
            <Link href="/">Početna</Link>
            <span className={styles.sep}>/</span>
            <span className={styles.current}>{current}</span>
          </nav>
          <span className={styles.eyebrow}>{eyebrow}</span>
          <h1 className={styles.title}>
            {title} {highlight && <span>{highlight}</span>}
          </h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
      </div>
    </section>
  );
}
