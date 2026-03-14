"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { TransitionLink } from "@/components/transitions/transition-link";
import styles from "./site-header.module.css";

const links = [
  { href: "/", label: "Home", index: "01" },
  { href: "/about", label: "About", index: "02" },
  { href: "/projects", label: "Projects", index: "03" },
  { href: "/contact", label: "Contact", index: "04" },
];

function getCurrentLabel(pathname: string) {
  if (pathname === "/") return "Home";
  if (pathname === "/about") return "About";
  if (pathname === "/contact") return "Contact";
  if (pathname === "/projects") return "Projects";
  if (pathname.startsWith("/projects/")) return "Project";
  return "Menu";
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dockHidden, setDockHidden] = useState(false);

  const currentLabel = useMemo(() => getCurrentLabel(pathname), [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    let rafId = 0;
    const threshold = 10;

    const updateDockVisibility = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastY;

      if (menuOpen) {
        setDockHidden(false);
        lastY = currentY;
        rafId = 0;
        return;
      }

      if (currentY <= 24) {
        setDockHidden(false);
      } else if (delta > threshold) {
        setDockHidden(true);
      } else if (delta < -threshold) {
        setDockHidden(false);
      }

      lastY = currentY;
      rafId = 0;
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateDockVisibility);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [menuOpen]);

  return (
    <header className={styles.wrapper}>
      <div className={styles.shell}>
        <div
          className={clsx(styles.overlay, menuOpen && styles.overlayOpen)}
          onClick={() => setMenuOpen(false)}
          aria-hidden={menuOpen ? "false" : "true"}
        />

        <div className={clsx(styles.panel, menuOpen && styles.panelOpen)}>
          <div className={styles.panelTop}>
            <span className={styles.panelEyebrow}>Menu</span>

            <button
              type="button"
              className={styles.closeButton}
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <span />
              <span />
            </button>
          </div>

          <nav className={styles.panelNav} aria-label="Overlay navigation">
            {links.map((link) => {
              const active =
                link.href === "/projects"
                  ? pathname === "/projects" || pathname.startsWith("/projects/")
                  : pathname === link.href;

              return (
                <TransitionLink
                  key={link.href}
                  href={link.href}
                  className={clsx(styles.panelLink, active && styles.panelLinkActive)}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className={styles.panelIndex}>{link.index}</span>
                  <span className={styles.panelLabel}>{link.label}</span>
                </TransitionLink>
              );
            })}
          </nav>

          <div className={styles.panelMeta}>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Email</span>
              <a href="mailto:hello@cathydolle.com" className={styles.metaValue}>
                hello@cathydolle.com
              </a>
            </div>

            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Focus</span>
              <span className={styles.metaValue}>
                Design agencies, photography, portfolios, premium interactive systems
              </span>
            </div>
          </div>

          <div className={styles.panelActions}>
            <TransitionLink
              href="/projects"
              className={styles.cta}
              onClick={() => setMenuOpen(false)}
            >
              <span>View projects</span>
              <span className={styles.ctaArrow}>↗</span>
            </TransitionLink>
          </div>
        </div>

        <div
          className={clsx(
            styles.dockWrap,
            dockHidden && !menuOpen && styles.dockWrapHidden,
          )}
        >
          <div className={clsx(styles.dock, menuOpen && styles.dockOpen)}>
            <TransitionLink
              href="/"
              className={styles.brand}
              aria-label="Go to homepage"
              onClick={() => setMenuOpen(false)}
            >
              <span className={styles.brandMark}>
                <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.homeIcon}>
                  <path d="M4.75 10.25 12 4.5l7.25 5.75" />
                  <path d="M6.5 9.75v9h11v-9" />
                  <path d="M10 18.75v-5h4v5" />
                </svg>
              </span>
            </TransitionLink>

            <div className={styles.center}>
              <span className={styles.centerLabel}>{currentLabel}</span>
            </div>

            <button
              type="button"
              className={clsx(styles.menuButton, menuOpen && styles.menuButtonOpen)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}