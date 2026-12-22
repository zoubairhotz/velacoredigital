import Link from "next/link";
import { ArrowRight, CalendarCheck, PhoneCall } from "lucide-react";
import { site } from "@/data/site";

type CtaBannerProps = {
  title?: string;
  description?: string;
};

export function CtaBanner({
  title = "Un besoin précis ? Un projet global ?",
  description = "Parlons de vos enjeux. Nous vous proposons un audit flash gratuit de 30 minutes et une feuille de route claire, sans engagement.",
}: CtaBannerProps) {
  return (
    <section aria-labelledby="cta-banner-title" className="container-page">
      <div className="relative overflow-hidden rounded-3xl bg-brand-navy px-6 py-12 text-white shadow-lift sm:px-10 md:px-14 md:py-16">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(600px circle at 92% 10%, rgba(6,182,212,0.28), transparent 55%), radial-gradient(500px circle at 5% 95%, rgba(32,137,209,0.32), transparent 55%)",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
          aria-hidden="true"
        />

        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-brand-cyan">
              <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Audit flash gratuit
            </span>
            <h2 id="cta-banner-title" className="mt-4 text-3xl font-bold leading-tight text-balance sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">{description}</p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
            <Link
              href="/contact#formulaire"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-brand-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-50"
            >
              Demander un audit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 font-mono text-sm font-semibold tabular-nums text-white transition-colors duration-200 hover:border-brand-cyan hover:text-brand-cyan"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
