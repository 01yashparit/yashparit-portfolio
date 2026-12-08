import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { profile } from "@/data/profile";
import styles from "./HeroSection.module.scss";

export function HeroSection() {
  return (
    <section className={styles.hero} id="home" aria-labelledby="hero-title">
      <Container className={styles.container}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.statusMark} aria-hidden="true" />
            AI / ML · SOFTWARE DEVELOPMENT
          </p>
          <h1 id="hero-title">
            Yash
            <br />
            <span>Dhanaji Parit</span>
          </h1>
          <p className={styles.positioning}>{profile.positioning}</p>
          <p className={styles.introduction}>{profile.introduction}</p>
          <div className={styles.actions}>
            <TextLink className={styles.primaryAction} href="#contact">
              Get in touch <span aria-hidden="true">↗</span>
            </TextLink>
            <TextLink className={styles.secondaryAction} href="#projects">
              Explore selected work <span aria-hidden="true">↓</span>
            </TextLink>
          </div>
          <ul className={styles.socialLinks} aria-label="Social profiles">
            {profile.socialLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.visual}>
          <div className={styles.visualTopline}>
            <span>PERSONAL MARK</span>
            <span>01 / 09</span>
          </div>
          <div className={styles.logoFrame}>
            <Image
              src="/icon.png"
              alt="YashParit YP monogram logo"
              width={627}
              height={627}
              priority
              unoptimized
            />
          </div>
          <div className={styles.visualCaption}>
            <span>ARTIFICIAL INTELLIGENCE</span>
            <span>HUMAN-CENTRED SOFTWARE</span>
          </div>
          <span className={styles.visualIndex} aria-hidden="true">
            YP
          </span>
        </div>
      </Container>
    </section>
  );
}
