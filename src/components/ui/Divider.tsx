import type { ComponentPropsWithoutRef } from "react";
import styles from "./Divider.module.scss";

export function Divider({
  className,
  ...props
}: ComponentPropsWithoutRef<"hr">) {
  return (
    <hr
      className={[styles.divider, className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
