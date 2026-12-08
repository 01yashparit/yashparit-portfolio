import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { PageShell } from "@/components/layout/PageShell";
import styles from "./preview.module.scss";

const colors = [
  { label: "Background", token: "--color-bg", value: "#101113" },
  { label: "Surface", token: "--color-surface", value: "#17191C" },
  { label: "Primary text", token: "--color-text", value: "#F4F4F2" },
  { label: "Secondary text", token: "--color-muted", value: "#A1A4A8" },
  { label: "Accent", token: "--color-accent", value: "#A7F36B" },
  { label: "Border", token: "--color-border", value: "#303236" },
];

const spacing = [
  { label: "space-2", size: "0.5rem" },
  { label: "space-4", size: "1rem" },
  { label: "space-8", size: "2rem" },
  { label: "space-12", size: "3rem" },
  { label: "space-24", size: "6rem" },
];

export const metadata = {
  title: "Design System Preview | YashParit Portfolio",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DesignSystemPreviewPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return (
    <PageShell className={styles.preview}>
      <header className={styles.hero}>
        <p className={styles.kicker}>YASHPARIT PORTFOLIO / DESIGN SYSTEM</p>
        <h1>Designed with intent.</h1>
        <p className={styles.lede}>
          A quiet, technical visual language built from a small set of
          consistent parts.
        </p>
        <div className={styles.heroMeta}>
          <Badge variant="accent">PHASE 02</Badge>
          <span>Dark digital editorial</span>
        </div>
      </header>

      <div className={styles.sections}>
        <section aria-labelledby="color-heading">
          <SectionHeading
            id="color-heading"
            eyebrow="01 / Palette"
            title="A restrained color system"
            description="Six core colors provide contrast and structure. Lime is reserved for emphasis and action."
          />
          <ul className={styles.palette}>
            {colors.map((color) => (
              <li className={styles.color} key={color.token}>
                <span
                  aria-hidden="true"
                  className={styles.swatch}
                  style={{ backgroundColor: color.value }}
                />
                <span className={styles.colorDetails}>
                  <span className={styles.colorLabel}>{color.label}</span>
                  <code>{color.token}</code>
                  <span className={styles.colorValue}>{color.value}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="type-heading">
          <SectionHeading
            id="type-heading"
            eyebrow="02 / Type"
            title="Editorial, not ornamental"
            description="Manrope carries the reading experience; IBM Plex Mono marks technical metadata."
          />
          <div className={styles.typeSamples}>
            <div className={styles.displaySample}>
              <span className={styles.sampleLabel}>Display / Manrope</span>
              <p>Make the work speak.</p>
            </div>
            <div className={styles.bodySample}>
              <span className={styles.sampleLabel}>Body / Manrope</span>
              <p>
                Clear hierarchy and generous line spacing keep the interface
                readable without competing with its content.
              </p>
            </div>
            <div className={styles.monoSample}>
              <span className={styles.sampleLabel}>Metadata / IBM Plex Mono</span>
              <p>BUILD · DETAIL · ITERATE</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="components-heading">
          <SectionHeading
            id="components-heading"
            eyebrow="03 / Components"
            title="Small, reusable building blocks"
            description="Controls retain clear labels, visible focus, and comfortable touch targets."
          />
          <div className={styles.componentStack}>
            <div className={styles.componentRow}>
              <span className={styles.sampleLabel}>Buttons</span>
              <div className={styles.buttonGroup}>
                <Button>Primary action</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Quiet action</Button>
              </div>
            </div>
            <Divider />
            <div className={styles.componentRow}>
              <span className={styles.sampleLabel}>Links</span>
              <div className={styles.linkGroup}>
                <TextLink href="#spacing">Accent link</TextLink>
                <TextLink href="#layout" muted>
                  Muted link
                </TextLink>
              </div>
            </div>
            <Divider />
            <div className={styles.componentRow}>
              <span className={styles.sampleLabel}>Badges</span>
              <div className={styles.badgeGroup}>
                <Badge>DESIGN SYSTEM</Badge>
                <Badge variant="accent">FEATURED</Badge>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="spacing-heading" id="spacing">
          <SectionHeading
            id="spacing-heading"
            eyebrow="04 / Rhythm"
            title="Space to focus"
            description="A repeatable spacing scale makes layouts feel considered from one section to the next."
          />
          <div className={styles.spacingList}>
            {spacing.map((item) => (
              <div className={styles.spacingItem} key={item.label}>
                <code>{item.label}</code>
                <span
                  aria-hidden="true"
                  className={styles.spacingBar}
                  style={{ width: item.size }}
                />
                <span className={styles.spacingValue}>{item.size}</span>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="layout-heading" id="layout">
          <SectionHeading
            id="layout-heading"
            eyebrow="05 / Layout"
            title="Responsive by default"
            description="Fluid gutters and a capped reading width keep this system comfortable on small and large screens."
          />
          <div className={styles.layoutSamples}>
            <Container className={styles.containerSample} size="wide">
              <span>Wide container</span>
              <code>80rem max</code>
            </Container>
            <Container className={styles.containerSample} size="reading">
              <span>Reading container</span>
              <code>52rem max</code>
            </Container>
          </div>
          <div
            aria-label="Responsive three-column sample"
            className="layout-grid layout-grid--three"
            role="group"
          >
            <div className={styles.gridItem}>01 / Flexible</div>
            <div className={styles.gridItem}>02 / Balanced</div>
            <div className={styles.gridItem}>03 / Clear</div>
          </div>
        </section>
      </div>

      <footer className={styles.footer}>
        <Divider />
        <div className={styles.footerContent}>
          <span>DESIGN SYSTEM PREVIEW · DEVELOPMENT ONLY</span>
          <TextLink href="/">Return to homepage</TextLink>
        </div>
      </footer>
    </PageShell>
  );
}
