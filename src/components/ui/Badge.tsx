import type { ComponentPropsWithoutRef } from "react";
import styles from "./Badge.module.scss";

type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  variant?: "neutral" | "accent";
};

export function Badge({
  children,
  className,
  variant = "neutral",
  ...props
}: BadgeProps) {
  return (
    <span
      className={[styles.badge, styles[variant], className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </span>
  );
}
