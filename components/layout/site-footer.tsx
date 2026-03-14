// components/layout/site-footer.tsx
import Link from "next/link";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="site-frame">
        <div className={styles.row}>
          <span className="section-label">Cathy Dolle</span>
          <div className={styles.links}>
            <Link href="mailto:hello@cathydolle.com">Email</Link>
            <Link href="https://behance.net" target="_blank" rel="noreferrer">
              Behance
            </Link>
            <Link href="https://arena.com" target="_blank" rel="noreferrer">
              Are.na
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}