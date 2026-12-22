import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";
import { OdooModuleShowcase } from "@/components/OdooAppGrid";
import { CtaBanner } from "@/components/CtaBanner";
import { services, extraExpertises } from "@/data/services";
import { site } from "@/data/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Services & Expertise Odoo — ERP, Cybersécurité, Cloud, Marketing digital",
  description:
    "Services velacore digital à Casablanca : intégration Odoo ERP (CRM, Ventes, Stocks, Facturation), informatique & cybersécurité, infogérance cloud, marketing digital SEO et formation.",
  path: "/services",
  keywords: [
    "services Odoo Casablanca",
    "intégration ERP Maroc",
    "cybersécurité Casablanca",
    "infogérance cloud Maroc",
    "marketing digital SEO Maroc",
    "modules Odoo",
  ],
});

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-surface" aria-labelledby="services-hero-title">
        <div className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-50" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-accent/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-page relative flex flex-col items-start gap-5 py-14 md:py-20">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs font-medium text-muted">
            <Link href="/" className="transition-colors hover:text-accent-strong">
              Accueil
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span aria-current="page" className="text-ink">
              Services
            </span>
          </nav>

          <span className="eyebrow">Services &amp; expertise Odoo</span>
          <h1
            id="services-hero-title"
            className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl"
          >
            Des solutions concrètes pour chaque étape de votre <span className="text-accent-strong">digitalisation</span>
          </h1>
          <p className="max-w-2xl text-pretty text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Infrastructure et cybersécurité, ERP Odoo sur mesure, marketing digital, conseil et formation :
            velacore digital couvre l&apos;ensemble de vos besoins numériques avec un interlocuteur unique.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {services.map((service) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent-strong"
              >
                {service.shortTitle}
              </a>
            ))}
            <a
              href="#modules"
              className="rounded-full border border-accent bg-accent-soft px-4 py-2 text-xs font-semibold text-accent-ink transition-colors hover:bg-btn hover:text-white"
            >
              Modules Odoo
            </a>
          </div>
        </div>
      </section>

      {/* Detailed services */}
      <section className="section bg-page" aria-label="Détail de nos services">
        <div className="container-page flex flex-col gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            const reversed = index % 2 === 1;
            return (
              <article
                key={service.slug}
                id={service.slug}
                className="card scroll-mt-28 overflow-hidden !rounded-3xl p-6 sm:p-8 lg:p-10"
              >
                <div className={`grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start ${reversed ? "" : ""}`}>
                  <div className={`flex flex-col gap-4 lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
                    <div className="flex items-center gap-4">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-strong">
                        <Icon className="h-7 w-7" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-wide text-accent-strong">
                          Service {service.number}
                        </p>
                        <h2 className="mt-0.5 text-2xl font-bold leading-tight text-ink sm:text-3xl">{service.title}</h2>
                      </div>
                    </div>

                    <p className="text-base leading-7 text-muted">{service.description}</p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {service.tags.map((tag) => (
                        <span key={tag} className="chip">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}#formulaire`}
                        className="btn-primary"
                      >
                        Demander un devis {service.shortTitle}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className={`lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
                    <div className="rounded-2xl border border-line bg-elevated/50 p-5 sm:p-6">
                      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">
                        Ce que nous prenons en charge
                      </p>
                      <ul className="flex flex-col gap-3">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5 text-sm leading-6 text-ink">
                            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {extraExpertises.map((item) => (
              <article key={item.title} className="card flex items-start gap-4 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-strong">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-base font-bold text-ink">{item.title}</h2>
                  <p className="mt-1.5 text-sm leading-6 text-muted">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Odoo module showcase */}
      <section id="modules" className="section scroll-mt-24 border-y border-line bg-surface" aria-labelledby="modules-title">
        <div className="container-page flex flex-col gap-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Suite Odoo unifiée</span>
              <h2 id="modules-title" className="mt-3 text-balance text-3xl font-bold leading-tight text-ink sm:text-4xl">
                Une grille modulaire, un seul système d&apos;information
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              Sélectionnez un module pour découvrir son rôle. Chaque brique est configurée selon vos processus
              commerciaux, comptables et logistiques au Maroc.
            </p>
          </div>

          <OdooModuleShowcase />

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-accent-soft/60 p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <p className="text-sm leading-6 text-ink">
                <strong className="font-semibold">Audit flash gratuit :</strong> identifions ensemble les modules
                Odoo prioritaires pour votre activité.
              </p>
            </div>
            <Link href="/contact?service=Audit%20flash%20gratuit#formulaire" className="btn-primary shrink-0">
              Réserver mon audit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Process strip */}
      <section className="section bg-page" aria-labelledby="process-title">
        <div className="container-page flex flex-col gap-8">
          <div className="max-w-2xl">
            <span className="eyebrow">Comment nous travaillons</span>
            <h2 id="process-title" className="mt-3 text-balance text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Une méthode simple, en quatre temps
            </h2>
          </div>
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "Audit", d: "Diagnostic de l'existant et priorités chiffrées." },
              { n: "02", t: "Déploiement", d: "Mise en œuvre par lots, tests et recette." },
              { n: "03", t: "Infogérance", d: "Exploitation, supervision et amélioration continue." },
              { n: "04", t: "Formation", d: "Autonomie des équipes et transfert de compétences." },
            ].map((step) => (
              <li key={step.n} className="card flex flex-col gap-2 p-5">
                <span className="font-mono text-xs font-bold tabular-nums text-accent-strong">{step.n}</span>
                <h3 className="text-base font-bold text-ink">{step.t}</h3>
                <p className="text-sm leading-6 text-muted">{step.d}</p>
              </li>
            ))}
          </ol>
          <p className="text-xs text-muted">
            Intervention à {site.city} et partout au {site.country} · Support trilingue FR / EN / AR
          </p>
        </div>
      </section>

      <div className="pb-16 md:pb-24">
        <CtaBanner />
      </div>
    </>
  );
}
