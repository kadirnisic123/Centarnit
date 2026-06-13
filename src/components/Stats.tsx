import { stats } from "@/data/stats";
import { Reveal } from "./Reveal";
import styles from "./Stats.module.css";

export function Stats() {
  return (
    <div className={styles.wrapper}>
      {stats.map((stat, index) => (
        <Reveal key={stat.label} delay={index * 80}>
          <article className={styles.card}>
            <div className={styles.value}>{stat.value}</div>
            <h3 className={styles.label}>{stat.label}</h3>
            <p className={styles.description}>{stat.description}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
