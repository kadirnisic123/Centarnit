import Link from "next/link";
import { navLinks, siteConfig } from "@/data/site";
import { programs } from "@/data/programs";
import styles from "./Footer.module.css";

const programLinks = programs.slice(0, 5);

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.brand} aria-label="Centar NIT">
              <span className={styles.logoMark}>N</span>
              <span>
                <span className={styles.brandName}>{siteConfig.name}</span>
              </span>
            </Link>
            <p className={styles.desc}>{siteConfig.description}</p>
          </div>

          <div>
            <h2 className={styles.colTitle}>Navigacija</h2>
            <ul className={styles.linkList}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.colTitle}>Programi</h2>
            <ul className={styles.linkList}>
              {programLinks.map((program) => (
                <li key={program.slug}>
                  <Link href="/programs" className={styles.link}>
                    {program.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.colTitle}>Kontakt</h2>
            <ul className={styles.linkList}>
              <li className={styles.contactItem}>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
              <li className={styles.contactItem}>
                <a href={`tel:${siteConfig.phonePrimary}`}>
                  +381 60 0390 702
                </a>
              </li>
              {siteConfig.addresses.map((address) => (
                <li key={address} className={styles.contactItem}>
                  {address}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {siteConfig.name}. Sva prava zadržana.
          </p>
          <div className={styles.bottomLinks}>
            <Link href="/about">O nama</Link>
            <Link href="/incubator">Inkubator</Link>
            <Link href="/contact">Kontakt</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
