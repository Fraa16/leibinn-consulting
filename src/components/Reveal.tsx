"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll-Reveal: blendet Inhalte beim Erreichen des Viewports sanft ein.
 * Ohne JavaScript oder bei prefers-reduced-motion bleibt alles sichtbar
 * (CSS-Regeln in globals.css greifen nur bei no-preference; ohne JS hebt
 * ein noscript-Style im Layout die Ausblendung auf).
 *
 * `onLoad`: für Inhalte im ersten Bildschirm (Hero). Blendet per CSS-Animation
 * direkt beim Laden ein, ohne auf JavaScript zu warten. Sonst erscheint der
 * größte sichtbare Text erst nach der Hydrierung (schlechter LCP-Wert).
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
  onLoad = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span";
  onLoad?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || onLoad) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onLoad]);

  return (
    <Tag
      // @ts-expect-error ref-Typ variiert je nach Tag
      ref={ref}
      className={`${onLoad ? "reveal-load" : "reveal"} ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
