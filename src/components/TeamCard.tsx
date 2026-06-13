import type { TeamMember } from "@/types";
import { cn } from "@/utils/cn";
import styles from "./TeamCard.module.css";

interface TeamCardProps {
  member: TeamMember;
  compact?: boolean;
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function TeamCard({ member, compact = false }: TeamCardProps) {
  return (
    <article className={cn(styles.card, compact && styles.compact)}>
      <span className={styles.avatar} aria-hidden="true">
        {initials(member.name)}
      </span>
      <div>
        <h3 className={styles.name}>{member.name}</h3>
        <p className={styles.role}>{member.role}</p>
      </div>
    </article>
  );
}
