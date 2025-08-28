"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";

type MagicBentoProps = {
  spotlightRadius?: number;
  glowColor?: string; // "r,g,b"
  className?: string;
  children: React.ReactNode;
};

/**
 * Minimal Magic Bento container:
 * - Magnetic tilt/parallax on child cards (elements with [data-bento-card])
 * - Radial spotlight following the cursor
 * - Soft glow using CSS variables
 */
export default function MagicBento({
  spotlightRadius = 320,
  glowColor = "132, 0, 255",
  className = "",
  children,
}: MagicBentoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const cards = Array.from(container.querySelectorAll<HTMLElement>("[data-bento-card]"));

    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      container.style.setProperty("--spot-x", `${x}px`);
      container.style.setProperty("--spot-y", `${y}px`);

      cards.forEach((card) => {
        const r = card.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = (e.clientX - cx) / r.width;
        const dy = (e.clientY - cy) / r.height;
        const dist = Math.hypot(dx, dy);
        const mag = Math.max(0, 1 - dist * 1.6);
        gsap.to(card, {
          x: dx * 14 * mag,
          y: dy * 14 * mag,
          rotateX: -dy * 10 * mag,
          rotateY: dx * 10 * mag,
          transformPerspective: 800,
          transformOrigin: "center",
          duration: 0.35,
          ease: "power2.out",
        });
      });
    };

    const onLeave = () => {
      cards.forEach((card) => {
        gsap.to(card, { x: 0, y: 0, rotateX: 0, rotateY: 0, duration: 0.45, ease: "power3.out" });
      });
    };

    container.addEventListener("mousemove", onMove);
    container.addEventListener("mouseleave", onLeave);
    return () => {
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{
        // Spotlight + glow
        ["--spot-r" as any]: `${spotlightRadius}px`,
        ["--glow" as any]: glowColor,
      }}
    >
      {/* spotlight overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-3xl
                   [mask-image:radial-gradient(circle_var(--spot-r)_at_var(--spot-x,var(--spot-r))_var(--spot-y,var(--spot-r)),#000,transparent_70%)] 
                   bg-[radial-gradient(circle_var(--spot-r)_at_var(--spot-x,var(--spot-r))_var(--spot-y,var(--spot-r)),rgba(var(--glow),0.22),transparent_70%)]" />
      {children}
    </div>
  );
}
