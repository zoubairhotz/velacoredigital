import {
  CloudCog,
  Cpu,
  GraduationCap,
  Layers,
  Megaphone,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  summary: string;
  description: string;
  features: string[];
  tags: string[];
};

export const services: Service[] = [
  {
    slug: "informatique-securite",
    number: "01",
    title: "Informatique & Sécurité",
    shortTitle: "Informatique & Sécurité",
    icon: ShieldCheck,
    summary:
      "Une infrastructure robuste, supervisée 24/7 et protégée contre les menaces numériques.",
    description:
      "Nous concevons, exploitons et sécurisons votre système d'information. De l'audit de votre parc à l'infogérance complète, nous garantissons la disponibilité, la performance et la continuité de vos services critiques.",
    features: [
      "Audit d'infrastructure et schéma directeur IT",
      "Infogérance et supervision proactive 24/7",
      "Cybersécurité : pare-feu, VPN, durcissement, sensibilisation",
      "Sauvegardes chiffrées et plan de reprise d'activité (PRA)",
      "Cloud privé, public et hybride haute disponibilité",
      "Support technique réactif sous SLA",
    ],
    tags: ["Supervision 24/7", "Cybersécurité", "PRA & Sauvegardes", "Cloud"],
  },
  {
    slug: "integration-odoo",
    number: "02",
    title: "Intégration Odoo",
    shortTitle: "Intégration Odoo",
    icon: Layers,
    summary:
      "Un ERP modulaire déployé sur mesure pour unifier vos processus métiers.",
    description:
      "De la prospection commerciale à la facturation, de la gestion des stocks multi-entrepôts aux projets, nous configurons Odoo selon vos règles métier réelles. Reprise de données, développement de modules spécifiques et intégrations tierces inclus.",
    features: [
      "Cadrage fonctionnel et déploiement Odoo sur mesure",
      "CRM, Ventes, Achats, Stocks, Facturation et Comptabilité",
      "Développement de modules spécifiques et connecteurs API",
      "Reprise de données et migration depuis vos anciens outils",
      "Formation des utilisateurs et accompagnement au changement",
      "Support et évolution continue après mise en production",
    ],
    tags: ["ERP Odoo", "CRM & SCM", "Modules sur mesure", "Formation"],
  },
  {
    slug: "marketing-digital",
    number: "03",
    title: "Marketing Digital",
    shortTitle: "Marketing Digital",
    icon: Megaphone,
    summary:
      "Des sites professionnels, une communication digitale claire et un référencement qui génère des prospects.",
    description:
      "Nous construisons votre présence en ligne : sites vitrines et e-commerce rapides, contenus utiles, référencement naturel (SEO) et campagnes ciblées. Chaque action est mesurée pour améliorer votre visibilité et votre acquisition.",
    features: [
      "Sites web professionnels, rapides et responsive",
      "Optimisation SEO technique, local et éditorial",
      "Stratégie de contenu et communication digitale",
      "Campagnes publicitaires et réseaux sociaux",
      "Analytics, suivi des conversions et reporting",
      "E-mailing et automatisation des prospects",
    ],
    tags: ["Site web", "SEO", "Contenu", "Acquisition"],
  },
  {
    slug: "conseil-formation",
    number: "04",
    title: "Conseil & Formation",
    shortTitle: "Conseil & Formation",
    icon: GraduationCap,
    summary:
      "Un accompagnement humain pour aligner stratégie, outils et compétences.",
    description:
      "Nos consultants et formateurs certifiés vous aident à prioriser vos investissements technologiques et à développer les compétences de vos équipes. L'adoption réelle des outils est notre mesure du succès.",
    features: [
      "Audit flash et diagnostic de maturité digitale",
      "Assistance à maîtrise d'ouvrage (AMOA)",
      "Formation Odoo utilisateurs et administrateurs",
      "Ateliers de conduite du changement",
      "Support trilingue français, anglais et arabe",
      "Accompagnement post-projet et transfert de savoir-faire",
    ],
    tags: ["Audit flash", "AMOA", "Formation", "Conduite du changement"],
  },
];

export const extraExpertises: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Automatisation des processus",
    description:
      "Workflows, notifications, synchronisations et tableaux de bord pour supprimer les tâches répétitives.",
    icon: Cpu,
  },
  {
    title: "Cloud & Hébergement infogéré",
    description:
      "Serveurs supervisés, mises à jour, sauvegardes et monitoring continu avec engagement de disponibilité.",
    icon: CloudCog,
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
