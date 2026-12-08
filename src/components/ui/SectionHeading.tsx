import type { ComponentPropsWithoutRef } from "react";
import styles from "./SectionHeading.module.scss";

type SectionHeadingProps = Omit<
  ComponentPropsWithoutRef<"header">,
  "children"
> & {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  className,
  description,
  eyebrow,
  title,
  ...props
}: SectionHeadingProps) {
  return (
    <header
      className={[styles.heading, className].filter(Boolean).join(" ")}
      {...props}
    >
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h2 className={styles.title}>{title}</h2>
      {description ? <p className={styles.description}>{description}</p> : null}
    </header>
  );
}
