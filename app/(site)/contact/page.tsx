"use client";

import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import styles from "./page.module.css";

gsap.registerPlugin(useGSAP);

const contactGroups = [
  {
    title: "New projects",
    items: ["hello@cathydolle.com", "+27 00 000 0000"],
  },
  {
    title: "General inquiries",
    items: ["studio@cathydolle.com", "Response within 1–2 working days"],
  },
  {
    title: "Location",
    items: ["Johannesburg, South Africa", "Available for selected remote collaborations"],
  },
  {
    title: "Social",
    items: ["Behance", "Are.na", "Instagram", "LinkedIn"],
    isLinks: true,
  },
];

export default function ContactPage() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const q = gsap.utils.selector(scope);

      const timeline = gsap.timeline({
        defaults: { ease: "power2.out" },
      });

      timeline
        .fromTo(
          q('[data-contact="panel"]'),
          {
            autoAlpha: 0,
            y: 20,
            scale: 0.996,
          },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
          },
        )
        .fromTo(
          q('[data-contact="topbar"]'),
          {
            autoAlpha: 0,
            y: 10,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
          },
          0.12,
        )
        .fromTo(
          q('[data-contact="title"]'),
          {
            autoAlpha: 0,
            y: 26,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
          },
          0.18,
        )
        .fromTo(
          q('[data-contact="intro"]'),
          {
            autoAlpha: 0,
            y: 18,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
          },
          0.28,
        )
        .fromTo(
          q('[data-contact="block"]'),
          {
            autoAlpha: 0,
            y: 16,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.06,
          },
          0.34,
        )
        .fromTo(
          q('[data-contact="footer"]'),
          {
            autoAlpha: 0,
            y: 14,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
          },
          0.46,
        )
        .fromTo(
          q('[data-contact="media"]'),
          {
            autoAlpha: 0,
            x: 18,
          },
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.9,
            ease: "power3.out",
          },
          0.18,
        )
        .fromTo(
          q('[data-contact="image"]'),
          {
            scale: 1.035,
          },
          {
            scale: 1,
            duration: 1.2,
            ease: "power3.out",
          },
          0.18,
        );
    },
    { scope },
  );

  return (
    <div ref={scope} className={`site-frame ${styles.page}`}>
      <section className={styles.shell}>
        <div className={styles.panel} data-contact="panel">
          <div className={styles.content}>
            <div className={styles.topbar} data-contact="topbar">
              <span className={styles.kicker}>Contact</span>
              <span className={styles.meta}>Available for selected commissions</span>
            </div>

            <div className={styles.headingWrap}>
              <h1 className={styles.title} data-contact="title">
                Contact
              </h1>
            </div>

            <div className={styles.body}>
              <div className={styles.intro} data-contact="intro">
                <p>
                  For portfolio commissions, brand work, or creative development support,
                  get in touch and share a little about the project.
                </p>
              </div>

              <div className={styles.infoGrid}>
                {contactGroups.map((group) => (
                  <div key={group.title} className={styles.infoBlock} data-contact="block">
                    <span className={styles.infoLabel}>{group.title}</span>

                    <div className={styles.infoValue}>
                      {group.isLinks ? (
                        <div className={styles.socials}>
                          <Link href="https://behance.net" target="_blank" rel="noreferrer">
                            Behance
                          </Link>
                          <Link href="https://www.are.na" target="_blank" rel="noreferrer">
                            Are.na
                          </Link>
                          <Link href="https://instagram.com" target="_blank" rel="noreferrer">
                            Instagram
                          </Link>
                          <Link href="https://linkedin.com" target="_blank" rel="noreferrer">
                            LinkedIn
                          </Link>
                        </div>
                      ) : (
                        group.items.map((item) =>
                          item.includes("@") ? (
                            <Link key={item} href={`mailto:${item}`} className={styles.inlineLink}>
                              {item}
                            </Link>
                          ) : (
                            <span key={item}>{item}</span>
                          ),
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.footerNote} data-contact="footer">
                <span className={styles.footerLabel}>Best for</span>
                <p>
                  Design agencies, photography portfolios, premium interactive websites,
                  and visually restrained digital systems.
                </p>
              </div>
            </div>
          </div>

          <div className={styles.media} data-contact="media" aria-hidden="true">
            <div className={styles.mediaImage} data-contact="image" />
          </div>
        </div>
      </section>
    </div>
  );
}