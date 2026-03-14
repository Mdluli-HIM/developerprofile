"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import clsx from "clsx";
import { projects } from "@/data/projects";
import { formatIndex, splitIntoColumns } from "@/lib/utils";
import { TransitionLink } from "@/components/transitions/transition-link";
import styles from "./home-experience.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Mode = "list" | "slider";

export function HomeExperience() {
  const [mode, setMode] = useState<Mode>("list");
  const [activeSlug, setActiveSlug] = useState(projects[1].slug);
  const [displaySlug, setDisplaySlug] = useState(projects[1].slug);

  const [leftProjects, rightProjects] = useMemo(() => splitIntoColumns(projects), []);
  const activeProject = useMemo(
    () => projects.find((project) => project.slug === displaySlug) ?? projects[0],
    [displaySlug],
  );

  const projectCountLabel = useMemo(() => String(projects.length).padStart(2, "0"), []);

  const scope = useRef<HTMLDivElement>(null);
  const heroPreludeRef = useRef<HTMLDivElement>(null);
  const heroIntroRef = useRef<HTMLDivElement>(null);
  const heroAsideRef = useRef<HTMLDivElement>(null);
  const archiveHeaderRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const archiveRef = useRef<HTMLElement>(null);

  const isStageAnimating = useRef(false);
  const isFirstStageRender = useRef(true);
  const queuedSlugRef = useRef<string | null>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useGSAP(
    () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '[data-hero-reveal="marker"]',
          { autoAlpha: 0, y: 18, scale: 0.985 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: "power2.out",
            delay: 0.04,
          },
        );

        gsap.fromTo(
          '[data-hero-reveal="eyebrow"]',
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            delay: 0.08,
          },
        );

        gsap.fromTo(
          '[data-hero-reveal="title"]',
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            delay: 0.14,
          },
        );

        gsap.fromTo(
          '[data-hero-reveal="body"]',
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            delay: 0.28,
          },
        );

        gsap.fromTo(
          '[data-hero-reveal="actions"]',
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            delay: 0.36,
          },
        );

        gsap.fromTo(
          ".home-reveal",
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.05,
            duration: 1,
            ease: "power2.out",
            delay: 0.12,
          },
        );

        if (archiveRef.current) {
          const heroTimeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: archiveRef.current,
              start: "top bottom-=8%",
              end: "top top+=16%",
              scrub: 1.1,
            },
          });

          heroTimeline
            .to(
              heroPreludeRef.current,
              {
                y: -24,
                autoAlpha: 0.16,
              },
              0,
            )
            .to(
              heroIntroRef.current,
              {
                y: -14,
                autoAlpha: 0.9,
              },
              0,
            )
            .to(
              heroAsideRef.current,
              {
                y: -18,
                autoAlpha: 0.42,
              },
              0,
            )
            .fromTo(
              archiveHeaderRef.current,
              {
                y: 14,
                autoAlpha: 0.45,
              },
              {
                y: 0,
                autoAlpha: 1,
              },
              0.08,
            );
        }

        ScrollTrigger.matchMedia({
          "(min-width: 901px)": () => {
            if (archiveRef.current) {
              gsap.to(stageRef.current, {
                y: 22,
                ease: "none",
                scrollTrigger: {
                  trigger: archiveRef.current,
                  start: "top bottom",
                  end: "bottom bottom",
                  scrub: 1.4,
                },
              });

              gsap.fromTo(
                `.${styles.projectRow}`,
                {
                  autoAlpha: 0.55,
                  y: 10,
                },
                {
                  autoAlpha: 1,
                  y: 0,
                  stagger: 0.035,
                  duration: 0.9,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: archiveRef.current,
                    start: "top 72%",
                    once: true,
                  },
                },
              );
            }
          },
          "(max-width: 900px)": () => {
            if (archiveRef.current) {
              gsap.fromTo(
                `.${styles.projectRow}`,
                {
                  autoAlpha: 0.65,
                  y: 10,
                },
                {
                  autoAlpha: 1,
                  y: 0,
                  stagger: 0.03,
                  duration: 0.8,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: archiveRef.current,
                    start: "top 82%",
                    once: true,
                  },
                },
              );
            }
          },
        });
      }, scope);

      return () => ctx.revert();
    },
    { scope, dependencies: [mode] },
  );

  const animateStageOut = useCallback((nextSlug: string) => {
    const stage = stageRef.current;

    if (!stage) {
      setDisplaySlug(nextSlug);
      return;
    }

    isStageAnimating.current = true;

    const items = stage.querySelectorAll("[data-stage-animate]");
    gsap.killTweensOf(items);

    gsap.to(items, {
      autoAlpha: 0,
      y: -5,
      scale: 0.998,
      duration: 0.42,
      stagger: 0.03,
      ease: "power2.inOut",
      overwrite: "auto",
      onComplete: () => {
        setDisplaySlug(nextSlug);
      },
    });
  }, []);

  useEffect(() => {
    if (activeSlug === displaySlug) return;

    if (isStageAnimating.current) {
      queuedSlugRef.current = activeSlug;
      return;
    }

    animateStageOut(activeSlug);
  }, [activeSlug, displaySlug, animateStageOut]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const items = stage.querySelectorAll("[data-stage-animate]");
    gsap.killTweensOf(items);

    if (isFirstStageRender.current) {
      isFirstStageRender.current = false;
      gsap.set(items, { autoAlpha: 1, y: 0, scale: 1 });
      return;
    }

    gsap.fromTo(
      items,
      {
        autoAlpha: 0,
        y: 14,
        scale: 0.9985,
      },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 1.05,
        stagger: 0.055,
        ease: "power3.out",
        overwrite: "auto",
        onComplete: () => {
          isStageAnimating.current = false;

          const queuedSlug = queuedSlugRef.current;

          if (queuedSlug && queuedSlug !== displaySlug) {
            queuedSlugRef.current = null;
            animateStageOut(queuedSlug);
            return;
          }

          queuedSlugRef.current = null;
        },
      },
    );
  }, [displaySlug, animateStageOut]);

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  const handleProjectActivate = (slug: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }

    hoverTimeoutRef.current = setTimeout(() => {
      setActiveSlug(slug);
    }, 180);
  };

  const handleScrollToArchive = () => {
    archiveRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section ref={scope} className={styles.wrapper}>
      <section className={clsx("site-frame", styles.heroSection)}>
        <div
          ref={heroPreludeRef}
          className={styles.heroPrelude}
          data-hero-reveal="marker"
          aria-hidden="true"
        >
          <div className={styles.heroPreludeHead}>
            <span className={styles.heroPreludeKicker}>Selected archive</span>
            <span className={styles.heroPreludeRule} />
            <span className={styles.heroPreludeCount}>{projectCountLabel}</span>
          </div>

          <div className={styles.heroPreludeFoot}>
            <span>Design / Development</span>
            <span>Interactive websites</span>
          </div>
        </div>

        <div className={styles.heroGrid}>
          <div ref={heroIntroRef} className={styles.heroIntro}>
            <span className="section-label" data-hero-reveal="eyebrow">
              Cathy Dolle — Designer & Developer
            </span>

            <h1 className={styles.heroTitle} data-hero-reveal="title">
              Quiet digital work shaped through image, typography, and restraint.
            </h1>
          </div>

          <div ref={heroAsideRef} className={styles.heroAside}>
            <p className={styles.heroBody} data-hero-reveal="body">
              A curated selection of portfolio systems, photography-led experiences,
              and premium interactive websites built with precision and editorial calm.
            </p>

            <div className={styles.heroActions} data-hero-reveal="actions">
              <button
                type="button"
                className={styles.heroButton}
                onClick={handleScrollToArchive}
              >
                <span>Enter archive</span>
                <span aria-hidden="true">↓</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section ref={archiveRef} className={styles.archiveSection}>
        <div
          ref={archiveHeaderRef}
          className={clsx("site-frame", styles.headerRow, "home-reveal")}
        >
          <span className="section-label">Portfolio of Cathy Dolle</span>

          <div className={styles.modes}>
            <button
              type="button"
              aria-pressed={mode === "list"}
              onClick={() => setMode("list")}
              className={clsx(styles.modeButton, mode === "list" && styles.modeButtonActive)}
            >
              List
            </button>

            <button
              type="button"
              aria-pressed={mode === "slider"}
              onClick={() => setMode("slider")}
              className={clsx(styles.modeButton, mode === "slider" && styles.modeButtonActive)}
            >
              Slider
            </button>
          </div>
        </div>

        {mode === "list" ? (
          <div className={clsx("site-frame", styles.listLayout)}>
            <div className={styles.column}>
              {leftProjects.map((project, index) => (
                <ProjectRow
                  key={project.slug}
                  project={project}
                  index={index}
                  active={project.slug === activeSlug}
                  onActivate={() => handleProjectActivate(project.slug)}
                />
              ))}
            </div>

            <div className={clsx(styles.centerStage, "home-reveal")} ref={stageRef}>
              <TransitionLink
                href={`/projects/${activeProject.slug}`}
                className={styles.stageLink}
              >
                <div className={styles.stageMeta} data-stage-animate>
                  <span>{activeProject.category}</span>
                  <span>Open project ↗</span>
                </div>

                <div className={styles.stack}>
                  {activeProject.gallery.slice(0, 4).map((image, index) => (
                    <figure
                      key={`${activeProject.slug}-${image.src}`}
                      className={styles.stackItem}
                      style={{ rotate: `${index % 2 === 0 ? -0.45 : 0.45}deg` }}
                      data-stage-animate
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 900px) 90vw, 40vw"
                        className={styles.stackImage}
                      />
                    </figure>
                  ))}
                </div>
              </TransitionLink>
            </div>

            <div className={styles.column}>
              {rightProjects.map((project, index) => (
                <ProjectRow
                  key={project.slug}
                  project={project}
                  index={index + leftProjects.length}
                  active={project.slug === activeSlug}
                  onActivate={() => handleProjectActivate(project.slug)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className={clsx("site-frame", styles.sliderLayout)}>
            {projects.slice(0, 6).map((project, index) => (
              <TransitionLink
                key={project.slug}
                href={`/projects/${project.slug}`}
                className={clsx(styles.sliderCard, "home-reveal")}
              >
                <div className={styles.sliderMeta}>
                  <span>{formatIndex(index)}</span>
                  <span>{project.title}</span>
                </div>

                <div className={styles.sliderImageWrap}>
                  <Image
                    src={project.poster}
                    alt={project.title}
                    fill
                    sizes="(max-width: 900px) 88vw, 30vw"
                    className={styles.sliderImage}
                  />
                </div>

                <p>{project.synopsis}</p>
              </TransitionLink>
            ))}
          </div>
        )}
      </section>
    </section>
  );
}

function ProjectRow({
  project,
  index,
  active,
  onActivate,
}: {
  project: (typeof projects)[number];
  index: number;
  active: boolean;
  onActivate: () => void;
}) {
  return (
    <TransitionLink
      href={`/projects/${project.slug}`}
      className={clsx(styles.projectRow, active && styles.projectRowActive, "home-reveal")}
      onMouseEnter={onActivate}
      onFocus={onActivate}
    >
      <span>{formatIndex(index)}</span>
      <span>{project.title}</span>
    </TransitionLink>
  );
}