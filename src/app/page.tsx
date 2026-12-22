import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Handshake,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { OdooHeroGrid } from "@/components/OdooAppGrid";
import { Testimonials } from "@/components/Testimonials";
import { CtaBanner } from "@/components/CtaBanner";
import { services } from "@/data/services";
import { stats } from "@/data/testimonials";
import { site } from "@/data/site";

export const metadata: Metadata = buildPageMetadata({
  title: "velacore digital | Odoo ERP, Cybersécurité & Transformation digitale à Casablanca",
  description:
    "Digitalisez votre entreprise avec velacore digital : intégration Odoo ERP, informatique & cybersécurité, marketing digital et cloud à Casablanca. Audit flash gratuit.",
  path: "/",
  keywords: [
    "Odoo Maroc",
    "Intégration ERP Casablanca",
    "Cybersécurité",
    "Transformation digitale",
    "Marketing digital SEO",
  ],
});

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-surface" aria-labelledby="hero-title">
        <div className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-60" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-accent/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-brand-cyan/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-page relative grid grid-cols-1 items-center gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="flex min-w-0 flex-col items-start gap-6 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-accent-soft px-3.5 py-1.5 text-xs font-semibold text-accent-ink">
              <BadgeCheck className="h-4 w-4 text-accent" aria-hidden="true" />
              Cabinet de conseil &amp; intégrateur Odoo à Casablanca
            </span>

            <h1
              id="hero-title"
              className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl xl:text-[3.5rem]"
            >
              Digitalisez votre entreprise avec <span className="text-accent-strong">Odoo</span> et nos solutions
              sur mesure
            </h1>

            <p className="max-w-2xl text-pretty text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Conseil, intégration ERP Odoo, cloud &amp; cybersécurité et marketing digital. velacore digital
              réunit les expertises essentielles pour moderniser vos processus et accélérer votre croissance au
              Maroc.
            </p>

            <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center">
              <Link href="/services" className="btn-primary w-full sm:w-auto">
                Découvrir nos services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contact?service=Audit%20flash%20gratuit#formulaire" className="btn-secondary w-full sm:w-auto">
                <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                Audit flash gratuit
              </Link>
            </div>

            <dl className="grid w-full grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-7 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <dt className="order-2 text-xs font-medium text-muted">{stat.label}</dt>
                  <dd className="order-1 font-display text-2xl font-extrabold tabular-nums text-ink sm:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <OdooHeroGrid />
          </div>
        </div>
      </section>

      {/* À propos snippet */}
      <section className="section bg-page" aria-labelledby="apropos-snippet-title">
        <div className="container-page grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="relative min-w-0 lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface shadow-lift">
              <Image
                src="/images/equipe-casablanca.jpg"
                alt="Équipe velacore digital en réunion de travail dans ses bureaux à Casablanca"
                width={1536}
                height={1024}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 right-4 hidden rounded-2xl border border-line bg-surface p-4 shadow-lift sm:block">
              <p className="font-display text-3xl font-extrabold tabular-nums text-accent-strong">10+</p>
              <p className="text-xs font-medium text-muted">ans d&apos;expérience IT</p>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-5 lg:col-span-7">
            <span className="eyebrow">À propos de velacore digital</span>
            <h2 id="apropos-snippet-title" className="text-balance text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Un partenaire IT à taille humaine, ancré à Casablanca
            </h2>
            <p className="text-pretty text-base leading-7 text-muted">
              Forte de plus de <strong className="font-semibold text-ink">10 ans d&apos;expérience IT</strong>,
              notre équipe accompagne les PME, ETI et groupes marocains dans la gestion sur mesure de leurs
              processus. Nous croyons aux projets collaboratifs : vos équipes connaissent leur métier, nous
              apportons la méthode, l&apos;outil et le transfert de compétences.
            </p>

            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { icon: Workflow, text: "Gestion des processus adaptée à votre organisation" },
                { icon: Handshake, text: "Projets menés en collaboration avec vos équipes" },
                { icon: ShieldCheck, text: "Infrastructure fiable, sécurisée et supervisée 24/7" },
                { icon: Clock, text: "Réactivité locale et support trilingue FR / EN / AR" },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-3 rounded-xl border border-line bg-surface p-3.5">
                  <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <span className="text-sm leading-6 text-ink">{item.text}</span>
                </li>
              ))}
            </ul>

            <div className="pt-1">
              <Link href="/a-propos" className="inline-flex items-center gap-2 text-sm font-semibold text-accent-strong transition-colors hover:text-accent">
                En savoir plus sur notre cabinet
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section border-y border-line bg-surface" aria-labelledby="services-title">
        <div className="container-page flex flex-col gap-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Nos services</span>
              <h2 id="services-title" className="mt-3 text-balance text-3xl font-bold leading-tight text-ink sm:text-4xl">
                Trois piliers pour digitaliser votre entreprise
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              De l&apos;infrastructure à la relation client, en passant par l&apos;ERP et la visibilité en ligne :
              une offre intégrée, pilotée par un interlocuteur unique.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.slug}
                  className="group card flex h-full flex-col justify-between gap-5 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lift"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent-strong transition-colors group-hover:bg-btn group-hover:text-white">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold tabular-nums text-muted/70">{service.number}</span>
                    </div>
                    <h3 className="text-lg font-bold leading-snug text-ink">{service.title}</h3>
                    <p className="text-sm leading-6 text-muted">{service.summary}</p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <ul className="flex flex-col gap-2 border-t border-line pt-4">
                      {service.features.slice(0, 3).map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-xs leading-5 text-muted">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/services#${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-strong transition-colors hover:text-accent"
                      aria-label={`Découvrir le service ${service.title}`}
                    >
                      Découvrir
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-accent-soft/60 p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <p className="text-sm font-semibold text-ink">
                Intégration Odoo : CRM, Ventes, Facturation, Stocks, Achats, Projets, RH, IA…
              </p>
              <p className="mt-1 text-sm text-muted">
                Découvrez la suite modulaire que nous déployons pour unifier vos opérations.
              </p>
            </div>
            <Link href="/services#modules" className="btn-secondary shrink-0 !bg-surface">
              Explorer les modules Odoo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="section bg-page" aria-labelledby="testimonials-title">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <span className="eyebrow">Ils nous font confiance</span>
            <h2 id="testimonials-title" className="text-balance text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Ce que nos clients disent de nous
            </h2>
            <p className="text-sm leading-6 text-muted">
              Des PME et ETI marocaines nous confient leur système d&apos;information, leur ERP et leur
              croissance digitale. Voici leurs retours.
            </p>
            <div className="mt-2 hidden rounded-2xl border border-line bg-surface p-5 lg:block">
              <p className="font-display text-4xl font-extrabold tabular-nums text-accent-strong">4,9/5</p>
              <p className="mt-1 text-xs text-muted">Satisfaction moyenne sur nos projets récents</p>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <div className="pb-16 md:pb-24">
        <CtaBanner />
      </div>

      {/* Contact rapide (SEO / accès direct) */}
      <section className="border-t border-line bg-surface py-10" aria-label="Coordonnées velacore digital">
        <div className="container-page flex flex-col items-start justify-between gap-4 text-sm text-muted md:flex-row md:items-center">
          <p>
            velacore digital — {site.city}, {site.country}. Téléphone :{" "}
            <a href={site.phoneHref} className="font-mono font-semibold tabular-nums text-ink hover:text-accent-strong">
              {site.phoneDisplay}
            </a>{" "}
            · E-mail :{" "}
            <a href={site.emailHref} className="font-semibold text-ink hover:text-accent-strong">
              {site.email}
            </a>
          </p>
          <Link href="/contact" className="inline-flex items-center gap-1.5 font-semibold text-accent-strong hover:text-accent">
            Nous contacter
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
