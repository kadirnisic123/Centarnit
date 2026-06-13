import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "ghost";
type Size = "small" | "medium" | "large";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  external?: boolean;
  type?: never;
  onClick?: never;
}

interface ActionButtonProps extends BaseProps {
  href?: never;
  external?: never;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

type ButtonProps = LinkButtonProps | ActionButtonProps;

function classes(
  variant: Variant,
  size: Size,
  fullWidth?: boolean,
  className?: string,
) {
  return cn(
    styles.button,
    styles[variant],
    size === "large" && styles.large,
    size === "small" && styles.small,
    fullWidth && styles.full,
    className,
  );
}

const Arrow = () => (
  <svg
    className={styles.arrow}
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "medium",
    fullWidth,
    withArrow,
    children,
    className,
  } = props;

  const content = (
    <>
      {children}
      {withArrow && <Arrow />}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const isExternal =
      props.external ?? /^https?:\/\//.test(props.href);

    if (isExternal) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes(variant, size, fullWidth, className)}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        href={props.href}
        className={classes(variant, size, fullWidth, className)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      className={classes(variant, size, fullWidth, className)}
    >
      {content}
    </button>
  );
}
