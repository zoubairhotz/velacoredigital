export const site = {
  name: "velacore digital",
  legalName: "velacore digital",
  tagline: "Cabinet de conseil & transformation digitale au Maroc",
  description:
    "velacore digital accompagne les entreprises marocaines dans leur transformation digitale : intégration Odoo ERP, infogérance cloud, cybersécurité et marketing digital à Casablanca.",
  url: "https://www.velacoredigital.ma",
  phoneDisplay: "+212 6 66 96 93 75",
  phoneHref: "tel:+212666969375",
  email: "contact@velacoredigital.ma",
  emailHref: "mailto:contact@velacoredigital.ma",
  city: "Casablanca",
  country: "Maroc",
  countryCode: "MA",
  address: {
    street: "Casablanca",
    city: "Casablanca",
    region: "Casablanca-Settat",
    postalCode: "20000",
    country: "MA",
  },
  ogLocale: "fr_MA",
  keywords: [
    "Odoo Maroc",
    "Intégration ERP Casablanca",
    "Cybersécurité",
    "Transformation digitale",
    "Marketing digital SEO",
    "Infogérance cloud Maroc",
    "Consulting IT Casablanca",
    "velacore digital",
  ],
  nav: [
    { label: "Accueil", href: "/" },
    { label: "À propos", href: "/a-propos" },
    { label: "Services", href: "/services" },
    { label: "Actualités", href: "/actualites" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof site;
