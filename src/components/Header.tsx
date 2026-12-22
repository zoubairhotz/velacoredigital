"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { LogoLink } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { site } from "@/data/site";

function LanguageSwitcher({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border border-line bg-elevated px-1.5 py-1 text-xs font-semibold ${className}`}
      role="group"
      aria-label="Choix de la langue"
    >
      <span className="rounded-full bg-surface px-2.5 py-1 text-accent-strong shadow-sm" aria-current="true">
        FR
      </span>
      <span className="px-1 text-line" aria-hidden="true">
        |
      </span>
      <button
        type="button"
        disabled
        aria-label="Version anglaise bientôt disponible"
        title="Version anglaise bientôt disponible"
        className="cursor-not-allowed rounded-full px-2.5 py-1 text-muted"
      >
        EN
      </button>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-200 ${
        scrolled
          ? "border-line bg-surface/90 shadow-soft backdrop-blur-xl"
          : "border-transparent bg-page/80 backdrop-blur-md"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-3 md:h-20 md:gap-4">
        <LogoLink />

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex xl:gap-2">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 xl:px-4 ${
                isActive(item.href)
                  ? "bg-accent-soft text-accent-ink"
                  : "text-muted hover:bg-elevated hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 xl:gap-3">
          <LanguageSwitcher className="hidden xl:inline-flex" />

          <ThemeToggle />

          <Link href="/contact#formulaire" className="btn-primary hidden !px-4 !py-2.5 text-xs sm:inline-flex xl:!px-5 xl:text-sm">
            Demander un audit
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>

      {open && (
        <div
          id="menu-mobile"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-page md:top-20 lg:hidden"
        >
          <nav aria-label="Navigation mobile" className="container-page flex flex-col gap-1 py-6">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                  isActive(item.href)
                    ? "bg-accent-soft text-accent-ink"
                    : "text-ink hover:bg-elevated"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-5 flex flex-col gap-3 border-t border-line pt-5">
              <a href={site.emailHref} className="px-4 text-sm text-muted">
                {site.email}
              </a>
              <div className="px-4">
                <LanguageSwitcher />
              </div>
              <Link
                href="/contact#formulaire"
                onClick={() => setOpen(false)}
                className="btn-primary mt-2 w-full"
              >
                Demander un audit
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
