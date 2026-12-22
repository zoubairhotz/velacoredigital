import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Handshake,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { methodSteps, stats } from "@/data/testimonials";
import { site } from "@/data/site";

export const metadata: Metadata = buildPageMetadata({
  title: "À propos — Cabinet de conseil & intégration Odoo à Casablanca",
  description:
    "Découvrez velacore digital, société marocaine spécialisée en intégration Odoo, développement sur mesure, ERP évolutifs et transformation digitale. Plus de 10 ans d'expérience IT à Casablanca.",
  path: "/a-propos",
  keywords: [
    "velacore digital",
    "cabinet de conseil IT Casablanca",
    "intégrateur Odoo Maroc",
    "transformation digitale Maroc",
    "ERP évolutif",
  ],
});

const values = [
  {
    icon: MapPin,
    title: "Ancrage marocain",
    description:
      "Une équipe basée à Casablanca qui comprend vos réalités réglementaires, fiscales et opérationnelles.",
  },
  {
    icon: Compass,
    title: "Architecture durable",
    description:
      "Des choix technologiques pérennes, sans dette technique inutile, capables d'accompagner votre croissance.",
  },
  {
    icon: Handshake,
    title: "Projets collaboratifs",
    description:
      "Nous construisons avec vos équipes, pas à leur place. Le transfert de compétences fait partie du livrable.",
  },
  {
    icon: ShieldCheck,
    title: "Sécurité et continuité",
    description:
      "Sauvegardes, supervision et plan de reprise intégrés dès la conception de votre système d'information.",
  },
];

const milestones = [
  {
    year: "Aujourd'hui",
    title: "Un cabinet intégré, de l'audit à l'exploitation",
    text: "velacore digital réunit consultants métiers, architectes Odoo et ingénieurs cloud pour couvrir tout le cycle de vie de votre système d'information.",
  },
  {
    year: "10+ ans",
    title: "Une expérience IT éprouvée",
    text: "Plus d'une décennie passée aux côtés de PME, ETI et groupes marocains sur des projets ERP, infrastructure et digital.",
  },
  {
    year: "Casablanca",
    title: "Proximité et réactivité",
    text: "Des ateliers sur site, un support réactif et un interlocuteur unique qui connaît votre dossier.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-surface" aria-labelledby="about-title">
        <div className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-50" aria-hidden="true" />
        <div className="container-page relative grid grid-cols-1 items-center gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-14">
          <div className="flex min-w-0 flex-col items-start gap-5 lg:col-span-6">
            <span className="eyebrow">À propos de nous</span>
            <h1
              id="about-title"
              className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl"
            >
              Une société marocaine dédiée à la réussite de votre <span className="text-accent-strong">transformation digitale</span>
            </h1>
            <p className="text-pretty text-base leading-7 text-muted sm:text-lg sm:leading-8">
              velacore digital accompagne les entreprises marocaines dans la modernisation de leur système
              d&apos;information. Notre expertise : l&apos;intégration Odoo ERP, le développement sur mesure et
              des solutions évolutives, pensées pour durer.
            </p>
            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <Link href="/contact#formulaire" className="btn-primary">
                Échanger avec notre équipe
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/services" className="btn-secondary">
                Nos services
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface shadow-lift">
              <Image
                src="/images/equipe-casablanca.jpg"
                alt="Consultants velacore digital échangeant autour d'un tableau de bord de transformation digitale"
                width={1400}
                height={933}
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section bg-page" aria-labelledby="story-title">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <span className="eyebrow">Notre histoire</span>
            <h2 id="story-title" className="text-balance text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Un cabinet à taille humaine, une exigence de grand groupe
            </h2>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-7">
            <p className="text-base leading-7 text-muted">
              Créée pour répondre aux besoins concrets des entreprises marocaines, velacore digital s&apos;est
              construite autour d&apos;une conviction : la technologie n&apos;a de valeur que si elle simplifie
              réellement le travail des équipes. Nous concevons des architectures ERP évolutives et des
              infrastructures fiables, adaptées à votre organisation et à votre croissance.
            </p>
            <p className="text-base leading-7 text-muted">
              Notre approche est collaborative. Nous prenons le temps de comprendre vos processus, de mesurer
              leur impact et de prioriser les chantiers à forte valeur. Puis nous déployons par lots, formons
              vos utilisateurs et assurons l&apos;exploitation de votre système d&apos;information.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {milestones.map((item) => (
                <div key={item.title} className="card p-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wide text-accent-strong">
                    {item.year}
                  </p>
                  <h3 className="mt-2 text-sm font-bold leading-5 text-ink">{item.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key figures */}
      <section className="border-y border-line bg-surface py-12" aria-label="Chiffres clés de velacore digital">
        <div className="container-page grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1 border-line md:border-l md:pl-6 md:first:border-l-0 md:first:pl-0">
              <span className="font-display text-4xl font-extrabold tabular-nums text-accent-strong sm:text-5xl">
                {stat.value}
              </span>
              <span className="text-sm font-semibold text-ink">{stat.label}</span>
              <span className="text-xs leading-5 text-muted">{stat.detail}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section bg-page" aria-labelledby="values-title">
        <div className="container-page flex flex-col gap-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Nos engagements</span>
              <h2 id="values-title" className="mt-3 text-balance text-3xl font-bold leading-tight text-ink sm:text-4xl">
                Ce qui guide chaque mission
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              Un interlocuteur unique, une méthode claire et un impact mesurable : nos engagements sont les mêmes
              pour tous nos clients.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {values.map((value) => (
              <article key={value.title} className="card flex h-full flex-col gap-4 p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent-strong">
                  <value.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-ink">{value.title}</h3>
                <p className="text-sm leading-6 text-muted">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology timeline */}
      <section className="section border-y border-line bg-surface" aria-labelledby="method-title">
        <div className="container-page flex flex-col gap-10">
          <div className="max-w-2xl">
            <span className="eyebrow">Notre méthodologie</span>
            <h2 id="method-title" className="mt-3 text-balance text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Audit, déploiement, infogérance, formation
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Un cycle maîtrisé de bout en bout, jalonné de livrables clairs et de points de validation avec vos
              équipes.
            </p>
          </div>

          <ol className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <span
              className="pointer-events-none absolute left-0 right-0 top-[22px] hidden h-px bg-line lg:block"
              aria-hidden="true"
            />
            {methodSteps.map((step) => (
              <li key={step.number} className="relative flex h-full flex-col gap-3 rounded-2xl border border-line bg-page p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-btn font-mono text-sm font-bold tabular-nums text-white shadow-soft">
                    {step.number}
                  </span>
                  <h3 className="text-lg font-bold text-ink">{step.title}</h3>
                </div>
                <p className="text-sm leading-6 text-muted">{step.description}</p>
                <ul className="mt-auto flex flex-col gap-1.5 border-t border-line pt-3">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-xs text-ink">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team / why us */}
      <section className="section bg-page" aria-labelledby="team-title">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <span className="eyebrow">Notre équipe</span>
            <h2 id="team-title" className="text-balance text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Des profils seniors, complémentaires et disponibles
            </h2>
            <p className="text-base leading-7 text-muted">
              Consultants métiers, architectes Odoo, ingénieurs cloud et spécialistes marketing travaillent
              ensemble sur chaque projet. Vous avez un interlocuteur unique et une équipe pluridisciplinaire
              derrière lui.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {[
              {
                icon: Layers,
                title: "Consultants & architectes Odoo",
                text: "Cadrage fonctionnel, configuration, développement de modules spécifiques et intégrations API.",
              },
              {
                icon: Building2,
                title: "Ingénieurs infrastructure & cloud",
                text: "Hébergement, supervision 24/7, sauvegardes, cybersécurité et plan de reprise d'activité.",
              },
              {
                icon: Users,
                title: "Formateurs & accompagnement",
                text: "Parcours utilisateurs et administrateurs, ateliers de conduite du changement et support.",
              },
              {
                icon: Sparkles,
                title: "Experts marketing digital",
                text: "Sites web performants, référencement naturel, contenus et acquisition de prospects.",
              },
            ].map((item) => (
              <article key={item.title} className="card flex flex-col gap-3 p-6">
                <item.icon className="h-6 w-6 text-accent" aria-hidden="true" />
                <h3 className="text-base font-bold text-ink">{item.title}</h3>
                <p className="text-sm leading-6 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="pb-16 md:pb-24">
        <CtaBanner
          title="Construisons ensemble votre feuille de route digitale"
          description={`Échangeons sur vos priorités à ${site.city}. Audit flash gratuit, diagnostic clair et plan d'action chiffré.`}
        />
      </div>
    </>
  );
}
