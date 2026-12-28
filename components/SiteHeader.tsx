"use client";

import { useState } from "react";
import { Mark } from "@/components/Mark";
import { usePerception } from "@/components/PerceptionProvider";

const links = [
  { href: "#products", label: "Products" },
  { href: "#studio", label: "Studio" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { shifted, toggle } = usePerception();

  return (
    <header className="site-header">
      <div className="site-shell header-bar">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <Mark className="brand-mark" />
          <span className="brand-name">Hallucination Engineering</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <button
            className="shift-toggle"
            type="button"
            aria-pressed={shifted}
            onClick={toggle}
          >
            Shift
          </button>
        </nav>

        <div className="header-mobile">
          <button
            className="shift-toggle"
            type="button"
            aria-pressed={shifted}
            onClick={toggle}
          >
            Shift
          </button>
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" className="nav-mobile" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
