import {
  BarChart3,
  Bot,
  Boxes,
  BriefcaseBusiness,
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  Contact,
  CreditCard,
  Factory,
  FileSignature,
  Files,
  FolderKanban,
  Globe,
  Headset,
  Landmark,
  Lightbulb,
  Mail,
  MessagesSquare,
  MonitorSmartphone,
  ReceiptText,
  RefreshCw,
  ShoppingBag,
  ShoppingCart,
  Store,
  Users,
  Wallet,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

export type OdooModule = {
  name: string;
  category: "Ventes" | "Opérations" | "Finance" | "Équipes" | "Digital";
  description: string;
  icon: LucideIcon;
};

export const odooModules: OdooModule[] = [
  { name: "CRM", category: "Ventes", icon: Contact, description: "Pipeline commercial, scoring des leads et relances automatisées." },
  { name: "Ventes", category: "Ventes", icon: ShoppingCart, description: "Devis, commandes, listes de prix et signature électronique." },
  { name: "Facturation", category: "Finance", icon: ReceiptText, description: "Factures conformes, relances automatiques et TVA simplifiée." },
  { name: "Stocks", category: "Opérations", icon: Boxes, description: "Multi-entrepôts, lots, numéros de série et réapprovisionnement." },
  { name: "Achats", category: "Opérations", icon: Warehouse, description: "Appels d'offres, commandes fournisseurs et contrôle des réceptions." },
  { name: "Projets", category: "Opérations", icon: FolderKanban, description: "Tâches, jalons, budgets et suivi de rentabilité par projet." },
  { name: "Support", category: "Équipes", icon: Headset, description: "Helpdesk omnicanal, SLA et base de connaissances." },
  { name: "Site Web", category: "Digital", icon: Globe, description: "Site vitrine et e-commerce connectés à vos données ERP." },
  { name: "RH", category: "Équipes", icon: Users, description: "Employés, congés, présences, notes de frais et recrutement." },
  { name: "Automatisation", category: "Digital", icon: RefreshCw, description: "Règles métier, workflows et connexions entre applications." },
  { name: "IA", category: "Digital", icon: Bot, description: "Assistants, prévisions et génération de contenu intégrés à Odoo." },
  { name: "Comptabilité", category: "Finance", icon: Landmark, description: "Comptabilité analytique conforme au plan comptable marocain." },
  { name: "Point de Vente", category: "Ventes", icon: Store, description: "Caisse tactile, tickets, inventaire et consolidation temps réel." },
  { name: "Marketing", category: "Ventes", icon: Mail, description: "Campagnes e-mailing, SMS et scoring automatique des prospects." },
  { name: "Tableaux de bord", category: "Finance", icon: BarChart3, description: "Indicateurs clés, prévisions et rapports consolidés." },
  { name: "Documents", category: "Équipes", icon: Files, description: "Gestion documentaire centralisée et versionnée." },
  { name: "Signature", category: "Ventes", icon: FileSignature, description: "Signature électronique des devis et contrats en ligne." },
  { name: "Agenda", category: "Équipes", icon: CalendarDays, description: "Rendez-vous, réunions et synchronisation des calendriers." },
  { name: "Abonnements", category: "Finance", icon: CreditCard, description: "Revenus récurrents, contrats et facturation périodique." },
  { name: "Fabrication", category: "Opérations", icon: Factory, description: "Nomenclatures, ordres de fabrication et contrôle qualité." },
  { name: "eCommerce", category: "Digital", icon: ShoppingBag, description: "Boutique en ligne, paiements et logistique connectés." },
  { name: "Documents RH", category: "Équipes", icon: ClipboardList, description: "Contrats, évaluations et dossiers du personnel." },
  { name: "Messagerie", category: "Équipes", icon: MessagesSquare, description: "Discussion d'équipe, canaux et suivi des activités." },
  { name: "Dépenses", category: "Finance", icon: Wallet, description: "Notes de frais, validations et remboursements." },
  { name: "Connaissances", category: "Équipes", icon: Lightbulb, description: "Base de connaissances interne collaborative." },
  { name: "Rendez-vous", category: "Ventes", icon: CalendarCheck, description: "Prise de rendez-vous en ligne et rappels automatiques." },
  { name: "Portail client", category: "Digital", icon: MonitorSmartphone, description: "Espace client pour devis, factures et tickets." },
  { name: "Affaires", category: "Ventes", icon: BriefcaseBusiness, description: "Suivi complet des opportunités et prévisions commerciales." },
];

export const moduleCategories: Array<OdooModule["category"] | "Tous"> = [
  "Tous",
  "Ventes",
  "Opérations",
  "Finance",
  "Équipes",
  "Digital",
];
