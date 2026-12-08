import type { ComponentPropsWithoutRef } from "react";
import { Container } from "@/components/ui/Container";
import styles from "./PageShell.module.scss";

export function PageShell({
  children,
  className,
  id = "main-content",
  ...props
}: ComponentPropsWithoutRef<"main">) {
  return (
    <main
      className={[styles.main, className].filter(Boolean).join(" ")}
      id={id}
      {...props}
    >
      <Container>{children}</Container>
    </main>
  );
}
