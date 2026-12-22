import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { site } from "@/data/site";
import { services } from "@/data/services";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-brand-navy text-white">
      <div className="container-page grid grid-cols-1 gap-10 py-14 md:grid-cols-12 md:py-16">
        <div className="flex flex-col gap-4 md:col-span-4">
          <Logo variant="dark" className="!h-12 self-start md:!h-14" />
          <p className="max-w-sm text-sm leading-6 text-slate-300">
            <strong className="font-semibold text-white">velacore digital</strong> — Cabinet de conseil &amp;
            transformation digitale au Maroc. Intégration Odoo ERP, cloud, cybersécurité et marketing digital
            depuis Casablanca.
          </p>
          <p className="text-xs leading-5 text-slate-400">
            Un interlocuteur unique, un impact mesurable.
          </p>
        </div>

        <div className="md:col-span-2">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Liens utiles</h2>
          <ul className="flex flex-col gap-2.5 text-sm text-slate-300">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.href === "/contact" ? "Contactez-nous" : item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Nos expertises</h2>
          <ul className="flex flex-col gap-2.5 text-sm text-slate-300">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services#${service.slug}`} className="transition-colors hover:text-white">
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Contact</h2>
          <ul className="flex flex-col gap-3 text-sm text-slate-300">
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-2.5 font-mono font-semibold tabular-nums text-white transition-colors hover:text-brand-cyan">
                <Phone className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={site.emailHref} className="inline-flex items-center gap-2.5 transition-colors hover:text-white">
                <Mail className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                {site.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
              {site.city}, {site.country}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-400 sm:flex-row">
          <p>© {year} velacore digital. Tous droits réservés.</p>
          <p className="text-center sm:text-right">
            Odoo ERP · Cybersécurité · Cloud · Marketing digital — Casablanca, Maroc
          </p>
        </div>
      </div>
    </footer>
  );
}
