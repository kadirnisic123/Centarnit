"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, siteConfig } from "@/data/site";
import { Button } from "./Button";
import { cn } from "@/utils/cn";
import styles from "./Navbar.module.css";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className={cn(styles.header, scrolled && styles.scrolled)}>
      <div className="container">
        <div className={styles.inner}>
          <Link href="/" className={styles.brand} aria-label="Centar NIT početna">
            <span className={styles.logoMark}>N</span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>{siteConfig.name}</span>
            </span>
          </Link>

          <nav className={styles.nav} aria-label="Glavna navigacija">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(styles.link, isActive(link.href) && styles.active)}
                aria-current={isActive(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <span className={styles.desktopCta}>
              <Button href="/contact" size="small" withArrow>
                Pridruži se
              </Button>
            </span>
            <button
              type="button"
              className={cn(styles.toggle, open && styles.toggleOpen)}
              aria-label={open ? "Zatvori meni" : "Otvori meni"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={cn(styles.mobilePanel, open && styles.mobileOpen)}
      >
        <nav className={styles.mobileNav} aria-label="Mobilna navigacija">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                styles.mobileLink,
                isActive(link.href) && styles.mobileLinkActive,
              )}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Button href="/contact" fullWidth withArrow>
          Pridruži se
        </Button>
      </div>
    </header>
  );
}
