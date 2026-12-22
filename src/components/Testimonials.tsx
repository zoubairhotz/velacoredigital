"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((direction: 1 | -1) => {
    setIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const timer = window.setInterval(() => go(1), 7000);
    return () => window.clearInterval(timer);
  }, [go, paused]);

  const active = testimonials[index];

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="card relative overflow-hidden !rounded-3xl p-6 sm:p-10">
        <Quote className="absolute right-6 top-6 h-16 w-16 text-accent/10 sm:h-24 sm:w-24" aria-hidden="true" />

        <div aria-live="polite" aria-atomic="true" className="relative">
          <div className="mb-6 flex items-center gap-1" aria-label="Note de 5 sur 5">
            {Array.from({ length: 5 }).map((_, star) => (
              <Star key={star} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
            ))}
          </div>

          <blockquote key={active.author} className="animate-fade-up">
            <p className="max-w-3xl font-display text-xl font-semibold leading-relaxed text-ink sm:text-2xl">
              « {active.quote} »
            </p>
            <footer className="mt-7 flex items-center gap-3.5">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-accent-ink"
                aria-hidden="true"
              >
                {active.initials}
              </span>
              <div>
                <cite className="block text-sm font-semibold not-italic text-ink">{active.author}</cite>
                <span className="block text-xs text-muted">
                  {active.role} · {active.company}
                </span>
              </div>
            </footer>
          </blockquote>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choisir un témoignage">
          {testimonials.map((item, dot) => (
            <button
              key={item.author}
              type="button"
              role="tab"
              aria-selected={dot === index}
              aria-label={`Témoignage ${dot + 1} sur ${testimonials.length} : ${item.author}`}
              onClick={() => setIndex(dot)}
              className={`h-2 rounded-full transition-all duration-300 ${
                dot === index ? "w-7 bg-accent-strong" : "w-2 bg-line hover:bg-muted"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button type="button" onClick={() => go(-1)} className="btn-secondary !px-4 !py-2.5 text-xs" aria-label="Témoignage précédent">
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Précédent
          </button>
          <button type="button" onClick={() => go(1)} className="btn-primary !px-4 !py-2.5 text-xs" aria-label="Témoignage suivant">
            Suivant
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
