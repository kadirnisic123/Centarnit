import { cn } from "@/utils/cn";
import styles from "./SectionHeader.module.css";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  as: Heading = "h2",
}: SectionHeaderProps) {
  return (
    <div className={cn(styles.header, align === "center" && styles.center)}>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <Heading className={styles.title}>
        <span className={styles.gradient}>{title}</span>
      </Heading>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}
