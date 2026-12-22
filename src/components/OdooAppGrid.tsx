"use client";

import { useEffect, useMemo, useState } from "react";
import { LayoutGrid, Search, Sparkles } from "lucide-react";
import { moduleCategories, odooModules, type OdooModule } from "@/data/modules";

const tileColors = [
  "bg-sky-500/12 text-sky-600 dark:bg-sky-400/15 dark:text-sky-300",
  "bg-violet-500/12 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300",
  "bg-emerald-500/12 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300",
  "bg-amber-500/12 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300",
  "bg-rose-500/12 text-rose-600 dark:bg-rose-400/15 dark:text-rose-300",
  "bg-cyan-500/12 text-cyan-600 dark:bg-cyan-400/15 dark:text-cyan-300",
];

function colorFor(index: number) {
  return tileColors[index % tileColors.length];
}

function Tile({ module, index }: { module: OdooModule; index: number }) {
  const Icon = module.icon;
  return (
    <div className="flex flex-col items-start gap-2 rounded-xl border border-line bg-surface p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-soft">
      <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${colorFor(index)}`}>
        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
      </span>
      <span className="text-xs font-semibold text-ink sm:text-[13px]">{module.name}</span>
    </div>
  );
}

/** Decorative launcher used in the hero. Themed entirely with CSS variables. */
export function OdooHeroGrid() {
  const featured = odooModules.slice(0, 12);

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -inset-4 -z-10 rounded-[28px] bg-gradient-to-tr from-accent/20 via-brand-cyan/10 to-transparent blur-2xl" aria-hidden="true" />

      <div className="card overflow-hidden !rounded-3xl border-line/80">
        <div className="flex items-center justify-between gap-3 border-b border-line bg-elevated/60 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-btn text-white">
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold leading-4 text-ink">Suite velacore · Odoo</p>
              <p className="text-[11px] leading-4 text-muted">Vos applications métiers, unifiées</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] font-medium text-muted">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-emerald-500" aria-hidden="true" />
            En ligne
          </span>
        </div>

        <div className="p-4">
          <div className="mb-3 flex items-center gap-2 rounded-xl border border-line bg-elevated/60 px-3 py-2 text-xs text-muted">
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            Rechercher une application…
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
            {featured.map((module, index) => (
              <Tile key={module.name} module={module} index={index} />
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-elevated/60 px-3 py-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted">
              <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Modules activés selon vos processus
            </span>
            <span className="font-mono text-[11px] font-semibold tabular-nums text-accent-strong">
              {odooModules.length}+ apps
            </span>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-2xl border border-line bg-surface px-3.5 py-2.5 shadow-lift sm:flex" aria-hidden="true">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-300">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[11px] font-semibold leading-4 text-ink">Déploiement sur mesure</p>
          <p className="text-[11px] leading-4 text-muted">CRM · Stocks · Facturation</p>
        </div>
      </div>
    </div>
  );
}

/** Interactive showcase for the Services page: filter by category and inspect a module. */
export function OdooModuleShowcase() {
  const [category, setCategory] = useState<(typeof moduleCategories)[number]>("Tous");
  const [query, setQuery] = useState("");
  const [selectedName, setSelectedName] = useState(odooModules[0].name);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return odooModules.filter((module) => {
      const matchesCategory = category === "Tous" || module.category === category;
      const matchesQuery =
        q.length === 0 ||
        module.name.toLowerCase().includes(q) ||
        module.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  useEffect(() => {
    if (filtered.length > 0 && !filtered.some((module) => module.name === selectedName)) {
      setSelectedName(filtered[0].name);
    }
  }, [filtered, selectedName]);

  const selected =
    filtered.find((module) => module.name === selectedName) ??
    odooModules.find((module) => module.name === selectedName) ??
    odooModules[0];
  const SelectedIcon = selected.icon;

  return (
    <div className="card overflow-hidden !rounded-3xl">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="border-b border-line p-5 sm:p-6 lg:col-span-8 lg:border-b-0 lg:border-r">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                <label htmlFor="module-search" className="sr-only">
                  Rechercher un module Odoo
                </label>
                <input
                  id="module-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Rechercher un module…"
                  className="w-full rounded-lg border border-line bg-page py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
                />
              </div>
              <p className="font-mono text-xs font-semibold tabular-nums text-muted" aria-live="polite">
                {filtered.length} module{filtered.length > 1 ? "s" : ""} affiché{filtered.length > 1 ? "s" : ""}
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer les modules par catégorie">
              {moduleCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                    category === item
                      ? "bg-btn text-white"
                      : "border border-line bg-elevated text-muted hover:border-accent hover:text-ink"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {filtered.length > 0 ? (
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-4">
                {filtered.map((module, index) => {
                  const Icon = module.icon;
                  const active = module.name === selected.name;
                  return (
                    <button
                      key={module.name}
                      type="button"
                      onClick={() => setSelectedName(module.name)}
                      aria-pressed={active}
                      className={`flex flex-col items-start gap-2 rounded-xl border p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft ${
                        active
                          ? "border-accent bg-accent-soft/60 shadow-soft"
                          : "border-line bg-surface hover:border-accent"
                      }`}
                    >
                      <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${colorFor(index)}`}>
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold text-ink sm:text-[13px]">{module.name}</span>
                      <span className="text-[11px] text-muted">{module.category}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-line bg-elevated/50 px-4 py-10 text-center">
                <p className="text-sm font-medium text-ink">Aucun module ne correspond à votre recherche.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("Tous");
                  }}
                  className="mt-2 text-sm font-semibold text-accent-strong hover:underline"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            )}
          </div>
        </div>

        <aside className="flex flex-col justify-between gap-6 bg-elevated/40 p-5 sm:p-6 lg:col-span-4">
          <div>
            <p className="eyebrow mb-4">Module sélectionné</p>
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-btn text-white shadow-soft">
              <SelectedIcon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="text-xl font-bold text-ink">{selected.name}</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-accent-strong">
              {selected.category}
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">{selected.description}</p>
          </div>

          <div className="rounded-xl border border-line bg-surface p-4">
            <p className="text-xs font-semibold text-ink">Déployé par nos consultants Odoo</p>
            <p className="mt-1 text-xs leading-5 text-muted">
              Configuration, reprise de données, formation et support inclus. Chaque module est adapté à vos
              règles métier.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
