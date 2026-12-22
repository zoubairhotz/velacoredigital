import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, ChevronRight, Clock, Tag } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { getPost, posts } from "@/data/posts";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/data/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article introuvable" };

  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/actualites/${post.slug}`,
    keywords: post.tags,
    ogType: "article",
    publishedTime: post.date,
    tags: post.tags,
  });
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = posts.filter((item) => item.slug !== post.slug && item.category === post.category).slice(0, 3);
  const fallback = posts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const suggestions = related.length > 0 ? related : fallback;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    inLanguage: "fr-MA",
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: `${site.url}/images/logo-light.png` },
    },
    mainEntityOfPage: `${site.url}/actualites/${post.slug}`,
    keywords: post.tags.join(", "),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />

      <article>
        <header className="relative overflow-hidden border-b border-line bg-surface">
          <div className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-50" aria-hidden="true" />
          <div className="container-page relative flex flex-col items-start gap-5 py-12 md:py-16">
            <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted">
              <Link href="/" className="transition-colors hover:text-accent-strong">
                Accueil
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link href="/actualites" className="transition-colors hover:text-accent-strong">
                Actualités
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="line-clamp-1 text-ink">
                {post.title}
              </span>
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-ink">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                <time dateTime={post.date}>{post.dateLabel}</time>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readTime} de lecture
              </span>
            </div>

            <h1 className="max-w-3xl text-balance text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl md:text-5xl">
              {post.title}
            </h1>
            <p className="max-w-2xl text-pretty text-base leading-7 text-muted sm:text-lg sm:leading-8">{post.lead}</p>
          </div>
        </header>

        <div className="section bg-page">
          <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <div className="prose-article card !rounded-3xl p-6 sm:p-9">
                {post.sections.map((section) => (
                  <section key={section.heading}>
                    <h2>{section.heading}</h2>
                    {section.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                    ))}
                  </section>
                ))}

                <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-line pt-6">
                  <Tag className="h-4 w-4 text-accent" aria-hidden="true" />
                  {post.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <Link href="/actualites" className="inline-flex items-center gap-2 text-sm font-semibold text-accent-strong hover:text-accent">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Retour aux actualités
                </Link>
              </div>
            </div>

            <aside className="flex flex-col gap-5 lg:col-span-4">
              <div className="card !rounded-3xl p-6">
                <span className="eyebrow">Besoin d&apos;un accompagnement ?</span>
                <h2 className="mt-3 text-xl font-bold leading-snug text-ink">
                  Parlons de votre projet Odoo ou cybersécurité
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Nos consultants vous proposent un audit flash gratuit et une feuille de route claire.
                </p>
                <Link href="/contact#formulaire" className="btn-primary mt-5 w-full">
                  Demander un audit
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href={site.phoneHref} className="btn-secondary mt-3 w-full font-mono tabular-nums">
                  {site.phoneDisplay}
                </a>
              </div>

              <div className="card !rounded-3xl p-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-muted">À lire aussi</h2>
                <ul className="mt-4 flex flex-col divide-y divide-line">
                  {suggestions.map((item) => (
                    <li key={item.slug} className="py-3 first:pt-0 last:pb-0">
                      <Link
                        href={`/actualites/${item.slug}`}
                        className="group flex flex-col gap-1 text-sm font-semibold leading-5 text-ink transition-colors hover:text-accent-strong"
                      >
                        {item.title}
                        <span className="text-xs font-normal text-muted">{item.dateLabel}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <div className="pb-16 md:pb-24">
        <CtaBanner />
      </div>
    </>
  );
}
