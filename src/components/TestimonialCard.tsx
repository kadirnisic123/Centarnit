import type { Testimonial } from "@/data/testimonials";
import styles from "./TestimonialCard.module.css";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className={styles.card}>
      <span className={styles.quoteMark} aria-hidden="true">
        &ldquo;
      </span>
      <p className={styles.quote}>{testimonial.quote}</p>
      <div className={styles.author}>
        <span className={styles.avatar} aria-hidden="true">
          {testimonial.name[0]}
        </span>
        <div>
          <p className={styles.name}>{testimonial.name}</p>
          <p className={styles.role}>{testimonial.role}</p>
        </div>
      </div>
    </article>
  );
}
