"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { clinic, navLinks } from "@/lib/clinic";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  // FAQ accordions: opening one question closes the others (as on the old site).
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLDetailsElement>(".accordion details"));
    const onToggle = (e: Event) => {
      const item = e.currentTarget as HTMLDetailsElement;
      if (!item.open) return;
      items.forEach((other) => { if (other !== item && other.parentElement === item.parentElement) other.open = false; });
    };
    items.forEach((i) => i.addEventListener("toggle", onToggle));
    return () => items.forEach((i) => i.removeEventListener("toggle", onToggle));
  }, [pathname]);

  const isCurrent =(href: string) =>
    href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href);

  return (
    <header className="site-header">
      <Link className="logo" href="/" aria-label={`${clinic.name}, home`}>
        <img src="/assets/logo-gold.png" alt="" />
      </Link>
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((o) => !o)}
      >
        <span></span>
        <span className="visually-hidden" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Menu</span>
      </button>
      <nav id="site-nav" className={`site-nav${open ? " is-open" : ""}`} aria-label="Primary">
        {navLinks.map(([href, label]) => (
          <Link key={href} href={href} aria-current={isCurrent(href) ? "page" : undefined} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
        <p className="nav-meta">
          46 Harley Street, London W1G 9PT<br />Mon–Fri 9am–6pm · Sat 10am–6pm<br />
          <a href={clinic.phoneHref}>{clinic.phoneDisplay}</a>
        </p>
      </nav>
      <Link className="btn btn-sm" href="/#enquire">Book a consultation</Link>
    </header>
  );
}
