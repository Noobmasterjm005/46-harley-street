"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Sections fade up gently as they scroll into view.
// It uses the Web Animations API rather than classes, so it never touches
// attributes React renders (no hydration warnings), and content is fully
// visible if the script never runs.
export default function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("main > section:not(.hero), .footer-cta, .footer-grid"),
    );
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        e.target.animate(
          [{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }],
          { duration: 700, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)", fill: "backwards" },
        );
      }),
      { threshold: 0.05 },
    );
    // Only content below the first screen animates; what's already visible stays put.
    targets.forEach((el) => { if (el.getBoundingClientRect().top > window.innerHeight) io.observe(el); });
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
