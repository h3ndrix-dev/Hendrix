"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

const plannedLinks = ["About", "Projects", "Photography", "Journal", "Playground"] as const;

export default function SiteChrome({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("hendrix-theme");
    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const nextTheme = saved === "dark" || saved === "light" ? saved : preferred;
    document.documentElement.dataset.theme = nextTheme;
  }, []);

  function toggleTheme() {
    const currentTheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const nextTheme = currentTheme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("hendrix-theme", nextTheme);
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="wordmark" href="/" aria-label="HENDRIX home">HENDRIX</Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link className="nav-link" href="/" aria-current="page">Home</Link>
            {plannedLinks.map((label) => <span className="nav-link nav-link-disabled" aria-disabled="true" title="Available in a later site phase" key={label}>{label}</span>)}
          </nav>
          <div className="header-actions">
            <span className="nav-link nav-link-disabled contact-link" aria-disabled="true" title="Available in a later site phase">Contact</span>
            <button className="icon-button" type="button" onClick={toggleTheme} aria-label="Toggle color theme" title="Toggle color theme">
              <span aria-hidden="true">◐</span>
            </button>
            <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
              <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
            </button>
          </div>
        </div>
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen}>
          <Link className="nav-link" href="/" aria-current="page" onClick={() => setMenuOpen(false)}>Home</Link>
          {[...plannedLinks, "Contact"].map((label) => <span className="nav-link nav-link-disabled" aria-disabled="true" title="Available in a later site phase" key={label}>{label}</span>)}
        </nav>
      </header>
      <main className="site-main" id="main">{children}</main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <span>HENDRIX · Testimony Moronkola · Minna, Nigeria</span>
          <div className="footer-links">
            <a href="https://github.com/h3ndrix-dev" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
