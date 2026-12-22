export type Post = {
  slug: string;
  title: string;
  category: "Odoo" | "ERP" | "Cybersécurité" | "Transformation digitale";
  date: string;
  dateLabel: string;
  readTime: string;
  excerpt: string;
  lead: string;
  sections: { heading: string; body: string[] }[];
  tags: string[];
};

export const posts: Post[] = [
  {
    slug: "choisir-odoo-erp-pme-marocaine",
    title: "Pourquoi Odoo est le choix ERP idéal pour les PME marocaines",
    category: "Odoo",
    date: "2026-11-18",
    dateLabel: "18 novembre 2026",
    readTime: "6 min",
    excerpt:
      "Modulaire, abordable et adaptable aux règles locales : découvrez pourquoi Odoo s'impose comme l'ERP de référence des PME et ETI au Maroc.",
    lead:
      "Choisir un ERP n'est pas un projet informatique : c'est une décision de gestion. Odoo séduit les entreprises marocaines par sa modularité, son coût maîtrisé et sa capacité à couvrir l'ensemble des processus dans un seul système.",
    sections: [
      {
        heading: "Un ERP modulaire qui grandit avec vous",
        body: [
          "Contrairement aux suites rigides, Odoo se déploie par modules. Vous démarrez avec le CRM et la facturation, puis ajoutez les stocks, les achats, les projets ou les ressources humaines selon vos priorités.",
          "Cette progressivité limite l'investissement initial et réduit les risques. Chaque brique s'active lorsque l'équipe est prête, sans remettre en cause l'existant.",
        ],
      },
      {
        heading: "Adapté aux réalités locales",
        body: [
          "Plan comptable marocain, TVA, devises multiples, multi-entrepôts : un intégrateur local configure Odoo pour respecter vos obligations réglementaires et vos pratiques de gestion.",
          "La proximité d'une équipe basée à Casablanca facilite les ateliers métiers, la formation et le support au quotidien.",
        ],
      },
      {
        heading: "Les clés d'un déploiement réussi",
        body: [
          "Un cadrage fonctionnel solide, une reprise de données propre et une conduite du changement assumée font la différence entre un projet subi et un outil réellement adopté.",
          "Notre méthode en quatre étapes — audit, déploiement, infogérance, formation — encadre chaque projet du diagnostic à l'autonomie des équipes.",
        ],
      },
    ],
    tags: ["Odoo", "ERP Maroc", "PME"],
  },
  {
    slug: "integration-erp-casablanca-guide",
    title: "Intégration ERP à Casablanca : 7 étapes pour un projet maîtrisé",
    category: "ERP",
    date: "2026-10-27",
    dateLabel: "27 octobre 2026",
    readTime: "7 min",
    excerpt:
      "De l'audit initial au transfert de compétences, voici les étapes clés pour déployer un ERP sans dépasser le budget ni perturber l'activité.",
    lead:
      "Un projet ERP réussi repose sur une méthode claire et une gouvernance partagée. Voici les étapes que nous appliquons sur chaque mission d'intégration à Casablanca et dans tout le Maroc.",
    sections: [
      {
        heading: "1 à 3 — Cadrer avant de configurer",
        body: [
          "L'audit des processus identifies les tâches répétitives et les points de rupture. Le cadrage fonctionnel priorise les besoins et chiffre la feuille de route.",
          "La reprise de données est préparée tôt : nettoyage, dédoublonnage et règles de migration évitent les mauvaises surprises.",
        ],
      },
      {
        heading: "4 à 5 — Configurer et tester",
        body: [
          "Les consultants configurent les modules, développent les spécifiques nécessaires et déroulent des scénarios de tests avec les équipes métiers.",
          "Les testeurs valident les cas réels : une commande complète, une clôture mensuelle, un inventaire tournant.",
        ],
      },
      {
        heading: "6 à 7 — Former et accompagner",
        body: [
          "La formation par rôle permet à chaque utilisateur de maîtriser ses écrans et ses procédures. Un support renforcé accompagne les premières semaines d'exploitation.",
          "L'infogérance prend ensuite le relais : supervision, sauvegardes et évolutions continues.",
        ],
      },
    ],
    tags: ["ERP", "Méthode projet", "Casablanca"],
  },
  {
    slug: "cybersecurite-pme-maroc",
    title: "Cybersécurité pour les PME marocaines : par où commencer ?",
    category: "Cybersécurité",
    date: "2026-09-30",
    dateLabel: "30 septembre 2026",
    readTime: "5 min",
    excerpt:
      "Pare-feu, sauvegardes, VPN, sensibilisation : les fondations d'une protection efficace, accessibles à toute entreprise.",
    lead:
      "Les attaques par rançongiciel et hameçonnage ne visent plus seulement les grands groupes. Les PME sont des cibles privilégiées car leurs protections sont souvent incomplètes.",
    sections: [
      {
        heading: "Les fondations indispensables",
        body: [
          "Une sauvegarde chiffrée, déconnectée et testée régulièrement est votre dernière ligne de défense. Sans restauration vérifiée, une sauvegarde n'est qu'une illusion de sécurité.",
          "Le durcissement des accès — mots de passe robustes, double authentification, VPN et pare-feu managé — réduit drastiquement la surface d'attaque.",
        ],
      },
      {
        heading: "L'humain, premier rempart",
        body: [
          "La majorité des incidents commence par un e-mail frauduleux. Des ateliers courts et concrets apprennent aux équipes à reconnaître les signaux d'alerte.",
          "Une procédure claire de signalement permet de réagir en minutes plutôt qu'en jours.",
        ],
      },
      {
        heading: "Superviser pour anticiper",
        body: [
          "La supervision 24/7 détecte les comportements anormaux et permet d'intervenir avant l'incident majeur. Un plan de reprise d'activité garantit la continuité des opérations.",
        ],
      },
    ],
    tags: ["Cybersécurité", "Sauvegardes", "PME"],
  },
  {
    slug: "transformation-digitale-maroc-2027",
    title: "Transformation digitale au Maroc : les priorités pour 2027",
    category: "Transformation digitale",
    date: "2026-09-08",
    dateLabel: "8 septembre 2026",
    readTime: "6 min",
    excerpt:
      "Automatisation, données, expérience client : les chantiers qui feront la différence pour les entreprises marocaines dans les prochains mois.",
    lead:
      "La transformation digitale n'est plus un projet ponctuel : elle devient une capacité permanente. Pour 2027, trois priorités se dégagent pour les entreprises marocaines.",
    sections: [
      {
        heading: "Automatiser les processus à forte valeur",
        body: [
          "Les tâches répétitives — saisies, relances, rapprochements — consomment un temps précieux. L'automatisation intégrée à l'ERP libère les équipes pour les activités à forte valeur.",
        ],
      },
      {
        heading: "Piloter par la donnée",
        body: [
          "Des tableaux de bord fiables et partagés permettent de décider vite. Encore faut-il une donnée unique, saisie une seule fois à la source.",
        ],
      },
      {
        heading: "Sécuriser la croissance",
        body: [
          "Cloud supervisé, sauvegardes et cybersécurité doivent évoluer au même rythme que l'entreprise. La résilience est un avantage compétitif.",
        ],
      },
    ],
    tags: ["Transformation digitale", "Automatisation", "Data"],
  },
  {
    slug: "seo-local-site-entreprise-maroc",
    title: "SEO local : comment être visible sur Google quand on est une PME marocaine",
    category: "Transformation digitale",
    date: "2026-08-21",
    dateLabel: "21 août 2026",
    readTime: "5 min",
    excerpt:
      "Fiche Google, pages localisées, contenus utiles : les leviers simples pour attirer des clients qui cherchent vos services près de chez eux.",
    lead:
      "Un site web sans visibilité est une vitrine dans une rue déserte. Le référencement local permet aux PME de capter des clients prêts à acheter, sans budget publicitaire illimité.",
    sections: [
      {
        heading: "Technique d'abord",
        body: [
          "Vitesse de chargement, version mobile, balises structurées et URL claires constituent la base que Google attend avant de récompenser le contenu.",
        ],
      },
      {
        heading: "Contenu utile et localisé",
        body: [
          "Une page par service, avec des exemples concrets et des références locales, répond mieux aux intentions de recherche qu'une page générique.",
          "Les retours clients et les études de cas renforcent la crédibilité et la conversion.",
        ],
      },
      {
        heading: "Mesurer et ajuster",
        body: [
          "Suivre les positions, les appels et les demandes de devis permet d'améliorer en continu les pages qui comptent vraiment pour l'activité.",
        ],
      },
    ],
    tags: ["SEO", "Marketing digital", "Visibilité"],
  },
  {
    slug: "reprise-donnees-migration-erp",
    title: "Reprise de données lors d'une migration ERP : éviter les pièges",
    category: "ERP",
    date: "2026-07-15",
    dateLabel: "15 juillet 2026",
    readTime: "5 min",
    excerpt:
      "Données incomplètes, doublons, historiques inutiles : les erreurs classiques et comment les éviter pour réussir votre migration vers Odoo.",
    lead:
      "La reprise de données est souvent sous-estimée. Elle conditionne pourtant la confiance des équipes dans le nouvel ERP dès le premier jour.",
    sections: [
      {
        heading: "Nettoyer avant de migrer",
        body: [
          "Migrer des données erronées revient à déplacer le problème. L'analyse de la qualité des données doit démarrer dès la phase de cadrage.",
          "Un périmètre clair — quelles données, quelle profondeur d'historique — évite de surcharger le projet.",
        ],
      },
      {
        heading: "Tester en conditions réelles",
        body: [
          "Plusieurs cycles de migration à blanc permettent de valider les volumes, les soldes et les liens entre les objets.",
          "Les équipes métiers valident les données clés : clients, articles, soldes de stocks et comptes.",
        ],
      },
      {
        heading: "Documenter et sécuriser",
        body: [
          "Chaque migration est documentée et les données sources restent archivées en lecture seule pendant la période de transition.",
        ],
      },
    ],
    tags: ["ERP", "Migration", "Données"],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
