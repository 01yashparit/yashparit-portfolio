import type { ComponentPropsWithoutRef } from "react";
import styles from "./TextLink.module.scss";

type TextLinkProps = ComponentPropsWithoutRef<"a"> & {
  muted?: boolean;
};

export function TextLink({
  children,
  className,
  muted = false,
  ...props
}: TextLinkProps) {
  return (
    <a
      className={[
        styles.link,
        muted ? styles.muted : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </a>
  );
}
