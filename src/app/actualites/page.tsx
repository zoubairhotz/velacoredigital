import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronRight, Clock, Newspaper } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { posts } from "@/data/posts";

export const metadata: Metadata = buildPageMetadata({
  title: "Actualités — Odoo, ERP, Cybersécurité & Transformation digitale au Maroc",
  description:
    "Conseils et analyses de velacore digital : intégration Odoo ERP au Maroc, cybersécurité des PME, transformation digitale, migration de données et SEO local.",
  path: "/actualites",
  keywords: [
    "actualités Odoo Maroc",
    "blog ERP Casablanca",
    "cybersécurité PME Maroc",
    "transformation digitale Maroc",
    "SEO local Maroc",
  ],
});

const categoryStyle: Record<string, string> = {
  Odoo: "bg-violet-500/12 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300",
  ERP: "bg-sky-500/12 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300",
  Cybersécurité: "bg-emerald-500/12 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300",
  "Transformation digitale": "bg-amber-500/12 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
};

export default function ActualitesPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-surface" aria-labelledby="news-title">
        <div className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-50" aria-hidden="true" />
        <div className="container-page relative flex flex-col items-start gap-5 py-14 md:py-20">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs font-medium text-muted">
            <Link href="/" className="transition-colors hover:text-accent-strong">
              Accueil
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span aria-current="page" className="text-ink">
              Actualités
            </span>
          </nav>

          <span className="eyebrow">
            <Newspaper className="h-4 w-4" aria-hidden="true" />
            Actualités &amp; conseils
          </span>
          <h1
            id="news-title"
            className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl"
          >
            Comprendre l&apos;ERP, la cybersécurité et la <span className="text-accent-strong">transformation digitale</span> au Maroc
          </h1>
          <p className="max-w-2xl text-pretty text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Des articles pratiques rédigés par nos consultants pour vous aider à choisir, déployer et sécuriser
            vos outils numériques.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="section bg-page" aria-label="Liste des articles">
        <div className="container-page flex flex-col gap-10">
          {/* Featured */}
          <article className="card group grid grid-cols-1 overflow-hidden !rounded-3xl lg:grid-cols-12">
            <div className="relative flex min-h-[220px] flex-col justify-between overflow-hidden bg-brand-navy p-7 text-white lg:col-span-5 lg:p-9">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(420px circle at 85% 15%, rgba(6,182,212,0.35), transparent 60%), radial-gradient(380px circle at 10% 90%, rgba(32,137,209,0.4), transparent 60%)",
                }}
                aria-hidden="true"
              />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-brand-cyan">
                  À la une
                </span>
                <p className="mt-6 font-display text-2xl font-extrabold leading-snug text-balance">
                  Odoo, ERP et cybersécurité : nos conseils pour les entreprises marocaines
                </p>
              </div>
              <p className="relative mt-8 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                velacore digital · Casablanca
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6 p-7 lg:col-span-7 lg:p-9">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${categoryStyle[featured.category]}`}>
                    {featured.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    <time dateTime={featured.date}>{featured.dateLabel}</time>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {featured.readTime} de lecture
                  </span>
                </div>
                <h2 className="text-balance text-2xl font-bold leading-snug text-ink sm:text-3xl">
                  <Link href={`/actualites/${featured.slug}`} className="transition-colors hover:text-accent-strong">
                    {featured.title}
                  </Link>
                </h2>
                <p className="text-base leading-7 text-muted">{featured.excerpt}</p>
              </div>

              <Link
                href={`/actualites/${featured.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent-strong transition-colors hover:text-accent"
                aria-label={`Lire l'article : ${featured.title}`}
              >
                Lire l&apos;article
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((post) => (
              <article
                key={post.slug}
                className="card group flex h-full flex-col gap-4 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lift"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${categoryStyle[post.category]}`}>
                    {post.category}
                  </span>
                  <span className="text-[11px] text-muted">
                    <time dateTime={post.date}>{post.dateLabel}</time>
                  </span>
                </div>

                <h2 className="text-lg font-bold leading-snug text-ink">
                  <Link href={`/actualites/${post.slug}`} className="transition-colors hover:text-accent-strong">
                    {post.title}
                  </Link>
                </h2>

                <p className="text-sm leading-6 text-muted">{post.excerpt}</p>

                <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readTime}
                  </span>
                  <Link
                    href={`/actualites/${post.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-accent-strong transition-colors hover:text-accent"
                    aria-label={`Lire l'article : ${post.title}`}
                  >
                    Lire
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="pb-16 md:pb-24">
        <CtaBanner
          title="Une question sur votre projet digital ?"
          description="Nos consultants vous répondent et vous orientent vers la solution la plus adaptée à votre entreprise."
        />
      </div>
    </>
  );
}
