import { profile } from "@/data/profile";
import styles from "./PortfolioFooter.module.scss";

export function PortfolioFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <a className={styles.wordmark} href="#home">
          <span aria-hidden="true">YP</span>
          Yash Dhanaji Parit
        </a>
        <p>AI / ML · SOFTWARE DEVELOPMENT</p>
        <div className={styles.links}>
          {profile.socialLinks.map((link) => (
            <a
              href={link.href}
              key={link.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
          <a href="#home">Back to top ↑</a>
        </div>
        <small>© {new Date().getFullYear()} Yash Dhanaji Parit</small>
      </div>
    </footer>
  );
}
