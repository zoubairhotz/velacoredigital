"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, ChevronDown, Loader2, Send } from "lucide-react";
import { site } from "@/data/site";

const serviceOptions = [
  "Audit flash gratuit",
  "Informatique & Sécurité",
  "Intégration Odoo",
  "Marketing Digital",
  "Conseil & Formation",
  "Autre besoin",
];

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  consent: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  consent: false,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^[+0-9 ().-]{8,20}$/;

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Veuillez indiquer votre nom (2 caractères minimum).";
  }
  if (values.company.trim().length < 2) {
    errors.company = "Veuillez indiquer le nom de votre entreprise.";
  }
  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Veuillez saisir une adresse e-mail valide.";
  }
  if (!phonePattern.test(values.phone.trim())) {
    errors.phone = "Veuillez saisir un numéro de téléphone valide.";
  }
  if (!values.service) {
    errors.service = "Veuillez sélectionner un service.";
  }
  if (values.message.trim().length < 20) {
    errors.message = "Décrivez votre besoin en 20 caractères minimum.";
  }
  if (!values.consent) {
    errors.consent = "Merci d'accepter que nous vous recontactions au sujet de votre demande.";
  }

  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

const inputClass =
  "w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/80 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 aria-[invalid=true]:border-red-500";

export function ContactForm() {
  const searchParams = useSearchParams();
  const preset = searchParams.get("service");
  const matchedPreset = serviceOptions.find((option) => option.toLowerCase() === preset?.toLowerCase());

  const [values, setValues] = useState<FormState>(() => ({
    ...initialState,
    service: matchedPreset ?? "",
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    if (status === "sent") setStatus("idle");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmitted(true);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    setStatus("sending");

    const subject = `Demande de contact — ${values.service} — ${values.company}`;
    const body = [
      `Nom : ${values.name}`,
      `Entreprise : ${values.company}`,
      `E-mail : ${values.email}`,
      `Téléphone : ${values.phone}`,
      `Service souhaité : ${values.service}`,
      "",
      "Message :",
      values.message,
    ].join("\n");

    const mailto = `${site.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.setTimeout(() => {
      setStatus("sent");
      window.location.href = mailto;
    }, 350);
  };

  if (status === "sent") {
    return (
      <div className="card flex flex-col items-start gap-4 !rounded-3xl p-6 sm:p-8" role="status" aria-live="polite">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-600 dark:text-emerald-300">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-xl font-bold text-ink">Merci, votre demande est prête à être envoyée</h3>
          <p className="mt-2 text-sm leading-6 text-muted">
            Votre logiciel de messagerie s&apos;est ouvert avec le récapitulatif de votre demande à destination de{" "}
            <a href={site.emailHref} className="font-semibold text-accent-strong hover:underline">
              {site.email}
            </a>
            . Si rien ne s&apos;est ouvert, cliquez sur le bouton ci-dessous ou appelez-nous directement.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`${site.emailHref}?subject=${encodeURIComponent(
              `Demande de contact — ${values.service} — ${values.company}`,
            )}&body=${encodeURIComponent(
              `Nom : ${values.name}\nEntreprise : ${values.company}\nE-mail : ${values.email}\nTéléphone : ${values.phone}\nService souhaité : ${values.service}\n\nMessage :\n${values.message}`,
            )}`}
            className="btn-primary"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            Ouvrir l&apos;e-mail
          </a>
          <a href={site.phoneHref} className="btn-secondary">
            {site.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setSubmitted(false);
              setValues({ ...initialState, service: matchedPreset ?? "" });
            }}
            className="btn-ghost"
          >
            Nouvelle demande
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card !rounded-3xl p-6 sm:p-8" aria-label="Formulaire de contact et de demande d'audit">
      <div className="mb-6">
        <span className="eyebrow">Parlons de votre projet</span>
        <h2 className="mt-2 text-2xl font-bold text-ink">Demander un audit ou un devis</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Remplissez ce formulaire : nous vous répondons sous un jour ouvré. Les champs marqués d&apos;un astérisque
          sont obligatoires.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-ink">
            Nom complet <span className="text-accent-strong">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={submitted && Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            placeholder="Ex. Amina Berrada"
            className={inputClass}
          />
          <FieldError id="name-error" message={submitted ? errors.name : undefined} />
        </div>

        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-semibold text-ink">
            Entreprise <span className="text-accent-strong">*</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            aria-invalid={submitted && Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
            placeholder="Ex. Atlas Distribution"
            className={inputClass}
          />
          <FieldError id="company-error" message={submitted ? errors.company : undefined} />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-ink">
            E-mail professionnel <span className="text-accent-strong">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={submitted && Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="vous@entreprise.ma"
            className={inputClass}
          />
          <FieldError id="email-error" message={submitted ? errors.email : undefined} />
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-ink">
            Téléphone <span className="text-accent-strong">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={submitted && Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            placeholder="+212 6 00 00 00 00"
            className={inputClass}
          />
          <FieldError id="phone-error" message={submitted ? errors.phone : undefined} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-ink">
            Service souhaité <span className="text-accent-strong">*</span>
          </label>
          <div className="relative">
            <select
              id="service"
              name="service"
              value={values.service}
              onChange={(event) => update("service", event.target.value)}
              aria-invalid={submitted && Boolean(errors.service)}
              aria-describedby={errors.service ? "service-error" : undefined}
              className={`${inputClass} appearance-none pr-10 ${values.service ? "" : "text-muted"}`}
            >
              <option value="" disabled>
                Sélectionnez un service
              </option>
              {serviceOptions.map((option) => (
                <option key={option} value={option} className="text-ink">
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
          </div>
          <FieldError id="service-error" message={submitted ? errors.service : undefined} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-ink">
            Votre message <span className="text-accent-strong">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={submitted && Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : "message-hint"}
            placeholder="Décrivez votre besoin, vos outils actuels et vos échéances…"
            className={`${inputClass} resize-y`}
          />
          {!errors.message && (
            <p id="message-hint" className="mt-1.5 text-xs text-muted">
              Plus votre contexte est précis, plus notre réponse sera utile.
            </p>
          )}
          <FieldError id="message-error" message={submitted ? errors.message : undefined} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="consent" className="flex items-start gap-3 text-sm leading-6 text-muted">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={(event) => update("consent", event.target.checked)}
              aria-invalid={submitted && Boolean(errors.consent)}
              aria-describedby={errors.consent ? "consent-error" : undefined}
              className="mt-1 h-4 w-4 shrink-0 rounded border-line accent-[#006098]"
            />
            <span>
              J&apos;accepte que velacore digital utilise ces informations pour répondre à ma demande. Aucune donnée
              n&apos;est cédée à des tiers. <span className="text-accent-strong">*</span>
            </span>
          </label>
          <FieldError id="consent-error" message={submitted ? errors.consent : undefined} />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"} className="btn-primary w-full sm:w-auto">
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Préparation…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Envoyer ma demande
            </>
          )}
        </button>
        <p className="text-xs leading-5 text-muted">
          Ou appelez-nous directement au{" "}
          <a href={site.phoneHref} className="font-mono font-semibold tabular-nums text-accent-strong hover:underline">
            {site.phoneDisplay}
          </a>
        </p>
      </div>
    </form>
  );
}
