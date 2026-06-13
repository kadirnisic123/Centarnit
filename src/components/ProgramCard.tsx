import type { Program, IconName, ProgramCategory } from "@/types";
import { Icon } from "./Icon";
import { Button } from "./Button";
import styles from "./ProgramCard.module.css";

const categoryIcon: Record<ProgramCategory, IconName> = {
  Development: "code",
  Web: "layers",
  Design: "spark",
  Robotics: "chip",
  Quality: "shield",
  Foundations: "graduation",
};

interface ProgramCardProps {
  program: Program;
  detailed?: boolean;
}

const Check = () => (
  <svg
    className={styles.check}
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export function ProgramCard({ program, detailed = false }: ProgramCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span className={styles.iconBox}>
          <Icon name={categoryIcon[program.category]} size={26} />
        </span>
        <span className={styles.category}>{program.category}</span>
      </div>

      <h3 className={styles.title}>{program.title}</h3>
      <p className={styles.summary}>
        {detailed ? program.description : program.summary}
      </p>

      <div className={styles.meta}>
        <span className={styles.metaItem}>
          <Icon name="compass" size={14} />
          {program.duration}
        </span>
        <span className={styles.metaItem}>
          <Icon name="users" size={14} />
          {program.schedule}
        </span>
        {program.lessons && (
          <span className={styles.metaItem}>
            <Icon name="graduation" size={14} />
            {program.lessons}
          </span>
        )}
        <span className={styles.metaItem}>
          <Icon name="target" size={14} />
          {program.level}
        </span>
      </div>

      {detailed && (
        <>
          <div className={styles.divider} />
          <ul className={styles.outcomes}>
            {program.outcomes.map((outcome) => (
              <li key={outcome} className={styles.outcome}>
                <Check />
                {outcome}
              </li>
            ))}
          </ul>
        </>
      )}

      <div className={styles.footer}>
        {program.instructor && (
          <p className={styles.instructor}>
            Predavač: <strong>{program.instructor}</strong>
          </p>
        )}
        <Button
          href={program.applyUrl}
          variant={detailed ? "primary" : "secondary"}
          size="small"
          fullWidth
          withArrow
        >
          Prijavi se
        </Button>
      </div>
    </article>
  );
}
