import type { ComponentPropsWithoutRef } from "react";
import styles from "./Container.module.scss";

type ContainerProps = ComponentPropsWithoutRef<"div"> & {
  size?: "wide" | "reading";
};

export function Container({
  children,
  className,
  size = "wide",
  ...props
}: ContainerProps) {
  return (
    <div
      className={[styles.container, styles[size], className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
