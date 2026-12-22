export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "En six semaines, velacore digital a unifié notre gestion commerciale et nos stocks dans Odoo. Nous avons divisé par trois le temps de préparation de nos devis.",
    author: "Amina Berrada",
    role: "Directrice générale",
    company: "Atlas Distribution",
    initials: "AB",
  },
  {
    quote:
      "Leur équipe a repris une infrastructure vieillissante et sécurisé l'ensemble de nos accès. La supervision 24/7 nous permet enfin de dormir sereins.",
    author: "Youssef El Mansouri",
    role: "Directeur des systèmes d'information",
    company: "Maghreb Industrie",
    initials: "YE",
  },
  {
    quote:
      "Site web, SEO et automatisation des prospects : nous avons gagné en visibilité et en qualité de contacts. Un partenaire qui parle notre langage métier.",
    author: "Salma Bennis",
    role: "Responsable marketing",
    company: "Horizon Retail",
    initials: "SB",
  },
];

export const stats = [
  { value: "10+", label: "ans d'expérience IT", detail: "Au service des entreprises marocaines" },
  { value: "50+", label: "projets livrés", detail: "Odoo, cloud et marketing digital" },
  { value: "24/7", label: "supervision", detail: "Infrastructure et cybersécurité" },
  { value: "99%", label: "disponibilité", detail: "Objectif de service cloud" },
];

export const methodSteps = [
  {
    number: "01",
    title: "Audit",
    description:
      "Diagnostic de votre système d'information, cadrage fonctionnel et feuille de route chiffrée.",
    points: ["Audit flash gratuit", "Cartographie des processus", "Priorisation des quick wins"],
  },
  {
    number: "02",
    title: "Déploiement",
    description:
      "Configuration Odoo, développement sur mesure, reprise de données et tests d'intégration.",
    points: ["Mise en œuvre par lots", "Tests métiers", "Recette utilisateur"],
  },
  {
    number: "03",
    title: "Infogérance",
    description:
      "Exploitation cloud sécurisée, supervision 24/7, sauvegardes et amélioration continue.",
    points: ["Monitoring continu", "Sauvegardes testées", "Support sous SLA"],
  },
  {
    number: "04",
    title: "Formation",
    description:
      "Montée en compétences de vos équipes et transfert de savoir-faire pour une autonomie durable.",
    points: ["Parcours par rôle", "Ateliers pratiques", "Support trilingue"],
  },
];
