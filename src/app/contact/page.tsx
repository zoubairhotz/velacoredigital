import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronRight, Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact — Demandez un audit ou un devis à Casablanca",
  description:
    "Contactez velacore digital à Casablanca : +212 6 66 96 93 75, contact@velacoredigital.ma. Demandez votre audit flash gratuit ou un devis pour Odoo, cybersécurité, cloud et marketing digital.",
  path: "/contact",
  keywords: [
    "contact velacore digital",
    "audit flash gratuit Casablanca",
    "devis Odoo Maroc",
    "consultant IT Casablanca",
    "contact intégrateur Odoo",
  ],
});

const contactCards = [
  {
    icon: Phone,
    label: "Téléphone",
    value: site.phoneDisplay,
    href: site.phoneHref,
    note: "Du lundi au vendredi, 9h–18h",
    mono: true,
  },
  {
    icon: Mail,
    label: "E-mail",
    value: site.email,
    href: site.emailHref,
    note: "Réponse sous un jour ouvré",
    mono: false,
  },
  {
    icon: MapPin,
    label: "Localisation",
    value: `${site.city}, ${site.country}`,
    href: "https://www.google.com/maps/search/?api=1&query=Casablanca%2C+Maroc",
    note: "Rendez-vous sur site ou en visioconférence",
    mono: false,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-surface" aria-labelledby="contact-title">
        <div className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-50" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-accent/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-page relative flex flex-col items-start gap-5 py-12 md:py-16">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs font-medium text-muted">
            <Link href="/" className="transition-colors hover:text-accent-strong">
              Accueil
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span aria-current="page" className="text-ink">
              Contact
            </span>
          </nav>

          <span className="eyebrow">Contactez-nous</span>
          <h1
            id="contact-title"
            className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl"
          >
            Parlons de votre <span className="text-accent-strong">projet digital</span>
          </h1>
          <p className="max-w-2xl text-pretty text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Un besoin précis ou un projet global ? Décrivez-nous votre situation : nous vous répondons rapidement
            avec une première analyse et, si vous le souhaitez, un audit flash gratuit.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section bg-page">
        <div className="container-page grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="flex flex-col gap-4">
              {contactCards.map((card) => (
                <a
                  key={card.label}
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener noreferrer" : undefined}
                  className="card group flex items-start gap-4 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-lift"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-strong transition-colors group-hover:bg-btn group-hover:text-white">
                    <card.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-muted">{card.label}</span>
                    <span className={`mt-1 block break-words text-base font-bold text-ink ${card.mono ? "font-mono tabular-nums" : ""}`}>
                      {card.value}
                    </span>
                    <span className="mt-1 block text-xs text-muted">{card.note}</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="card flex flex-col gap-4 p-6">
              <h2 className="text-base font-bold text-ink">Horaires &amp; disponibilité</h2>
              <ul className="flex flex-col gap-3 text-sm text-muted">
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-ink">Lundi – Vendredi :</strong> 9h00 – 18h00
                    <br />
                    <strong className="font-semibold text-ink">Support infogérance :</strong> supervision 24/7
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    Vos informations restent confidentielles et ne sont utilisées que pour répondre à votre demande.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-accent-soft/60 p-5">
              <p className="text-sm font-semibold text-ink">Vous préférez un échange direct ?</p>
              <p className="mt-1 text-sm leading-6 text-muted">
                Appelez-nous au{" "}
                <a href={site.phoneHref} className="font-mono font-semibold tabular-nums text-accent-strong hover:underline">
                  {site.phoneDisplay}
                </a>{" "}
                ou écrivez à{" "}
                <a href={site.emailHref} className="font-semibold text-accent-strong hover:underline">
                  {site.email}
                </a>
                .
              </p>
            </div>
          </div>

          <div id="formulaire" className="scroll-mt-28 lg:col-span-7">
            <Suspense
              fallback={
                <div className="card !rounded-3xl p-8 text-sm text-muted" role="status">
                  Chargement du formulaire…
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
