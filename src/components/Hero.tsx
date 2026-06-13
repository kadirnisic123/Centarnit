import { Button } from "./Button";
import { Icon } from "./Icon";
import styles from "./Hero.module.css";

const pills = [
  "IT obuke",
  "Biznis inkubator",
  "Mentorstvo",
  "IT zajednica",
  "Inovacije",
];

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.grid} />
        <div className={`${styles.orb} ${styles.orb1}`} />
        <div className={`${styles.orb} ${styles.orb2}`} />
      </div>

      <div className="container">
        <div className={styles.inner}>
          <div className={styles.content}>
            <span className={styles.badge}>
              <span className={styles.dot} />
              Tehnološki hub iz Novog Pazara
            </span>

            <h1 className={styles.title}>
              Gradimo budućnost <span>IT ekosistema</span> i startapova
            </h1>

            <p className={styles.subtitle}>
              Centar NIT je biznis inkubator, obrazovni centar i pokretač IT
              zajednice. Vaša ideja, naše iskustvo — zajedno stvaramo prostor
              za znanje, inovacije i održiv rast regiona.
            </p>

            <div className={styles.actions}>
              <Button href="/incubator" size="large" withArrow>
                Pokreni svoj startup
              </Button>
              <Button href="/programs" variant="secondary" size="large">
                Istraži programe
              </Button>
            </div>

            <ul className={styles.pills}>
              {pills.map((pill) => (
                <li key={pill} className={styles.pill}>
                  {pill}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.visual}>
            <div className={styles.card}>
              <div className={styles.cardHead}>
                <div className={styles.cardDots}>
                  <span />
                  <span />
                  <span />
                </div>
                <span className={styles.cardLabel}>centar-nit</span>
              </div>

              <div>
                <p className={styles.codeLine}>
                  <span>1</span>
                  <span>
                    <span className={styles.kw}>const</span> nit ={" "}
                    <span className={styles.fn}>buildEcosystem</span>(&#123;
                  </span>
                </p>
                <p className={styles.codeLine}>
                  <span>2</span>
                  <span>
                    {"  "}mission:{" "}
                    <span className={styles.str}>&quot;znanje&quot;</span>,
                  </span>
                </p>
                <p className={styles.codeLine}>
                  <span>3</span>
                  <span>
                    {"  "}focus:{" "}
                    <span className={styles.str}>&quot;startupi&quot;</span>,
                  </span>
                </p>
                <p className={styles.codeLine}>
                  <span>4</span>
                  <span>
                    {"  "}region:{" "}
                    <span className={styles.str}>&quot;Novi Pazar&quot;</span>,
                  </span>
                </p>
                <p className={styles.codeLine}>
                  <span>5</span>
                  <span>&#125;);</span>
                </p>
              </div>

              <div className={styles.miniStats}>
                <div className={styles.miniStat}>
                  <div className={styles.miniValue}>15+</div>
                  <div className={styles.miniLabel}>IT kurseva</div>
                </div>
                <div className={styles.miniStat}>
                  <div className={styles.miniValue}>8</div>
                  <div className={styles.miniLabel}>ciklusa inkubacije</div>
                </div>
              </div>
            </div>

            <div className={styles.floatTag}>
              <Icon name="rocket" size={18} />
              Vaša ideja — naše iskustvo
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
