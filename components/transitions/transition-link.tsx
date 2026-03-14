// components/transitions/transition-link.tsx
"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import Link, { type LinkProps } from "next/link";
import { forwardRef } from "react";
import { usePageTransition } from "@/components/providers/page-transition-provider";

type TransitionLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>;

function resolveHref(href: TransitionLinkProps["href"]) {
  if (typeof href === "string") {
    return href;
  }

  return href.pathname ?? "/";
}

export const TransitionLink = forwardRef<HTMLAnchorElement, TransitionLinkProps>(
  function TransitionLink({ href, onClick, target, children, ...rest }, ref) {
    const { navigate, isTransitioning } = usePageTransition();
    const hrefString = resolveHref(href);

    const isBypassed =
      target === "_blank" ||
      hrefString.startsWith("http") ||
      hrefString.startsWith("mailto:") ||
      hrefString.startsWith("tel:") ||
      hrefString.startsWith("#");

    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event);

      if (
        event.defaultPrevented ||
        isBypassed ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      event.preventDefault();
      navigate(hrefString);
    };

    return (
      <Link
        ref={ref}
        href={href}
        onClick={handleClick}
        target={target}
        aria-disabled={isTransitioning ? true : undefined}
        {...rest}
      >
        {children}
      </Link>
    );
  },
);