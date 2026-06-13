import { Button } from "@/components/Button";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={styles.wrap}>
      <div className={styles.glow} aria-hidden="true" />
      <div className="container">
        <div className={styles.inner}>
          <span className={styles.code}>404</span>
          <h1 className={styles.title}>Stranica nije pronađena</h1>
          <p className={styles.text}>
            Stranica koju tražite ne postoji ili je premeštena. Vratite se na
            početnu i nastavite istraživanje Centra NIT.
          </p>
          <div className={styles.actions}>
            <Button href="/" size="large" withArrow>
              Nazad na početnu
            </Button>
            <Button href="/contact" variant="secondary" size="large">
              Kontaktiraj nas
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
