// components/providers/page-transition-provider.tsx
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import styles from "./page-transition-provider.module.css";

type PageTransitionContextValue = {
  navigate: (href: string) => void;
  isTransitioning: boolean;
};

const PageTransitionContext = createContext<PageTransitionContextValue | null>(null);

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const panelTopRef = useRef<HTMLDivElement>(null);
  const panelBottomRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const initialRender = useRef(true);
  const pendingHrefRef = useRef<string | null>(null);
  const isAnimatingRef = useRef(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const revealPage = useCallback((withOverlay: boolean) => {
    const page = document.querySelector("[data-transition-page]");
    const panelTop = panelTopRef.current;
    const panelBottom = panelBottomRef.current;
    const label = labelRef.current;

    if (!page) {
      isAnimatingRef.current = false;
      setIsTransitioning(false);
      document.documentElement.classList.remove("is-transitioning");
      return;
    }

    window.scrollTo({ top: 0, left: 0 });

    if (!withOverlay) {
      gsap.fromTo(
        page,
        { autoAlpha: 0, y: 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "opacity,visibility,transform",
        },
      );
      return;
    }

    gsap.set(page, { autoAlpha: 0, y: 26 });

    const timeline = gsap.timeline({
      defaults: { ease: "power4.inOut" },
      onComplete: () => {
        isAnimatingRef.current = false;
        setIsTransitioning(false);
        pendingHrefRef.current = null;
        document.documentElement.classList.remove("is-transitioning");
      },
    });

    timeline
      .to(label, { autoAlpha: 0, y: -8, duration: 0.24 }, 0)
      .to(panelTop, { scaleY: 0, transformOrigin: "top center", duration: 0.74 }, 0.08)
      .to(panelBottom, { scaleY: 0, transformOrigin: "bottom center", duration: 0.74 }, 0.08)
      .to(
        page,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.82,
          ease: "power3.out",
          clearProps: "opacity,visibility,transform",
        },
        0.28,
      );
  }, []);

  useEffect(() => {
    gsap.set([panelTopRef.current, panelBottomRef.current], { scaleY: 0 });
    gsap.set(labelRef.current, { autoAlpha: 0, y: 10 });
  }, []);

  useEffect(() => {
    if (initialRender.current) {
      initialRender.current = false;
      revealPage(false);
      return;
    }

    revealPage(Boolean(pendingHrefRef.current));
  }, [pathname, revealPage]);

  const navigate = useCallback(
    (href: string) => {
      const cleanHref = href.split("#")[0] || "/";

      if (cleanHref === pathname || isAnimatingRef.current) {
        return;
      }

      const page = document.querySelector("[data-transition-page]");
      const panelTop = panelTopRef.current;
      const panelBottom = panelBottomRef.current;
      const label = labelRef.current;

      isAnimatingRef.current = true;
      pendingHrefRef.current = cleanHref;
      setIsTransitioning(true);
      document.documentElement.classList.add("is-transitioning");

      const timeline = gsap.timeline({
        defaults: { ease: "power4.inOut" },
        onComplete: () => {
          router.push(href);
        },
      });

      timeline
        .set([panelTop, panelBottom], { scaleY: 0 })
        .set(label, { autoAlpha: 0, y: 10 })
        .to(page, { autoAlpha: 0.35, y: -18, duration: 0.45 }, 0)
        .to(panelTop, { scaleY: 1, transformOrigin: "top center", duration: 0.62 }, 0)
        .to(panelBottom, { scaleY: 1, transformOrigin: "bottom center", duration: 0.62 }, 0)
        .to(label, { autoAlpha: 1, y: 0, duration: 0.24 }, 0.18);
    },
    [pathname, router],
  );

  const value = useMemo(
    () => ({
      navigate,
      isTransitioning,
    }),
    [isTransitioning, navigate],
  );

  return (
    <PageTransitionContext.Provider value={value}>
      {children}

      <div
        className={styles.overlay}
        data-active={isTransitioning ? "true" : "false"}
        aria-hidden="true"
      >
        <div ref={panelTopRef} className={`${styles.panel} ${styles.panelTop}`} />
        <div ref={panelBottomRef} className={`${styles.panel} ${styles.panelBottom}`} />
        <div ref={labelRef} className={styles.label}>
          Cathy Dolle
        </div>
      </div>
    </PageTransitionContext.Provider>
  );
}

export function usePageTransition() {
  const context = useContext(PageTransitionContext);

  if (!context) {
    throw new Error("usePageTransition must be used within PageTransitionProvider.");
  }

  return context;
}