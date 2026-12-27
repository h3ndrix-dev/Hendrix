"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

const homepageLinks = [
  ["About", "/about"],
  ["Projects", "/projects"],
  ["Photography", "/photography"],
  ["Journal", "/journal"],
] as const;
const secondaryLinks = [
  ["Garden", "/garden"],
  ["Playground", "/playground"],
] as const;
const themeChangeEvent = "hendrix-theme-change";

type Theme = "light" | "dark";

function subscribeToTheme(onChange: () => void) {
  window.addEventListener(themeChangeEvent, onChange);
  return () => window.removeEventListener(themeChangeEvent, onChange);
}

function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event(themeChangeEvent));
}

function getCurrentPage(href: string, pathname: string) {
  if (href.includes("#")) return undefined;
  const isCurrentPage = pathname === href
    || (href === "/projects" && pathname.startsWith("/projects/"))
    || (href === "/journal" && pathname.startsWith("/journal/"))
    || (href === "/contact" && pathname === "/contact");
  return isCurrentPage ? "page" : undefined;
}

function NavigationLinkList({ pathname, onNavigate }: { pathname?: string; onNavigate?: () => void }) {
  return (
    <>
      <Link className="nav-link" href="/" aria-current={pathname ? getCurrentPage("/", pathname) : undefined} onClick={onNavigate}>Home</Link>
      {homepageLinks.map(([label, href]) => (
        <Link className="nav-link" href={href} aria-current={pathname ? getCurrentPage(href, pathname) : undefined} key={href} onClick={onNavigate}>
          {label}
        </Link>
      ))}
    </>
  );
}

function CurrentNavigationLinkList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return <NavigationLinkList pathname={pathname} onNavigate={onNavigate} />;
}

function ContactNavigationLink({
  className,
  pathname,
  onNavigate,
}: {
  className: string;
  pathname?: string;
  onNavigate?: () => void;
}) {
  return (
    <Link className={className} href="/contact" aria-current={pathname ? getCurrentPage("/contact", pathname) : undefined} onClick={onNavigate}>
      Contact
    </Link>
  );
}

function CurrentContactNavigationLink({ className, onNavigate }: { className: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  return <ContactNavigationLink className={className} pathname={pathname} onNavigate={onNavigate} />;
}

export default function SiteChrome({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem("hendrix-theme");
    } catch {
      // The system preference remains available if storage is disabled.
    }
    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const nextTheme = saved === "dark" || saved === "light" ? saved : preferred;
    applyTheme(nextTheme);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    applyTheme(nextTheme);
    try {
      window.localStorage.setItem("hendrix-theme", nextTheme);
    } catch {
      // Theme switching still works for the current page if storage is disabled.
    }
  }

  function closeMobileNavigation() {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="wordmark" href="/" aria-label="HENDRIX home">HENDRIX</Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Suspense fallback={<NavigationLinkList />}>
              <CurrentNavigationLinkList />
            </Suspense>
          </nav>
          <div className="header-actions">
            <Suspense fallback={<ContactNavigationLink className="nav-link contact-link" />}>
              <CurrentContactNavigationLink className="nav-link contact-link" />
            </Suspense>
            <button
              className="icon-button"
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme. Current theme: ${theme}.`}
              aria-pressed={theme === "dark"}
              title={`Switch to ${theme === "light" ? "dark" : "light"} theme (currently ${theme})`}
            >
              <span aria-hidden="true">◐</span>
            </button>
            <button ref={menuButtonRef} className="menu-button" type="button" onClick={() => setMenuOpen((isOpen) => !isOpen)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
              <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
            </button>
          </div>
        </div>
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen}>
          <Suspense fallback={<NavigationLinkList onNavigate={closeMobileNavigation} />}>
            <CurrentNavigationLinkList onNavigate={closeMobileNavigation} />
          </Suspense>
          <Suspense fallback={<ContactNavigationLink className="nav-link" onNavigate={closeMobileNavigation} />}>
            <CurrentContactNavigationLink className="nav-link" onNavigate={closeMobileNavigation} />
          </Suspense>
        </nav>
      </header>
      <main className="site-main" id="main">{children}</main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <span>HENDRIX · Testimony Moronkola</span>
          <nav className="footer-navigation" aria-label="Footer navigation">
            <Link href="/">Home</Link>
            {homepageLinks.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
            {secondaryLinks.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
            <Link href="/contact">Contact</Link>
          </nav>
          <div className="footer-links">
            <a href="https://github.com/h3ndrix-dev" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
