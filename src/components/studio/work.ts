import type { Locale } from "@/i18n/config";
/**
 * Every project shown on the site: the /realisations index,
 * the case study pages (/project/:id, /agent/:id) and the homepage reel.
 * Texts come from the previous project pages; colours from each product's identity.
 */

export type CaseType = "web" | "agent";

export type Shot = { src: string; w: number; h: number };

export type Case = {
  type: CaseType;
  /** Route parameter (/project/:id or /agent/:id). */
  id: string;
  href: string;
  name: string;
  /** Long title, used for the page <title>. */
  metaTitle: string;
  /** Short kind of product, e.g. "Application e-learning". */
  category: string;
  /** Three key technologies, e.g. "TypeScript · Supabase · Stripe". */
  stackShort: string;
  intro: string;
  summary: string;
  stack: string[];
  features: string[];
  tags: string[];
  /** Wide image at the top of the case study (none: typographic poster). */
  cover?: Shot;
  /** Image of the card in the index and the homepage reel. */
  card?: string;
  /** object-position of the card image when its framing needs a hint. */
  cardPos?: string;
  /** wide: screenshot fills the card · tall: screenshot + name · phone: mobile screenshot · poster: name only */
  layout: "wide" | "tall" | "phone" | "poster";
  gallery: Shot[];
  bg: string;
  fg: string;
  status?: string;
};

const shot = (src: string, w: number, h: number): Shot => ({ src, w, h });
const R = "/realisation";

const WEB: Omit<Case, "type" | "href">[] = [
  {
    id: "10",
    name: "Oenoboost",
    metaTitle: "OENOBOOST – Application éducative sur le monde du vin",
    category: "Application e-learning",
    stackShort: "TypeScript · Supabase · Stripe",
    intro:
      "Application web éducative autour du vin\u00a0: carte interactive des vignobles français (Mapbox), modules d'apprentissage, outil de dégustation guidée et quiz gamifiés avec abonnement premium.",
    summary:
      "OenoBoost est une plateforme e-learning complète dédiée au monde du vin, développée en TypeScript avec Supabase. Elle intègre une carte interactive des appellations françaises via Mapbox, des modules pédagogiques (vignoble, cépages, vinification, dictionnaire), un outil de dégustation visuelle, des quiz gamifiés et un système d'abonnement premium via Stripe. Un projet ambitieux, bilingue, mobile-first et monétisé dès le lancement.",
    stack: ["TypeScript", "Supabase (Auth + DB)", "Mapbox API", "Stripe (abonnements)", "Resend (emails)", "i18n FR/EN"],
    features: [
      "Carte interactive des vignobles français via l'API Mapbox avec navigation régions et AOP",
      "Modules d'apprentissage complets\u00a0: Vignoble, Cépages, Sols, Vinification, Dictionnaire",
      "Outil de dégustation guidée pas-à-pas avec sélection visuelle des couleurs de robe",
      "Système de quiz multi-niveaux\u00a0: débutant, intermédiaire, expert et question du jour",
      "Profil utilisateur avec système de progression XP et niveaux gamifiés",
      "Système d'abonnement premium géré via Stripe avec contrôle des accès",
      "Notifications et emails transactionnels via Resend",
      "Application bilingue FR/EN avec switch de langue intégré",
      "Interface mobile-first avec design élégant aux tons beige et bordeaux",
    ],
    tags: ["TypeScript", "Supabase", "Mapbox", "Stripe", "Resend", "Éducatif"],
    cover: shot(`${R}/oenoboost/main2.webp`, 1535, 1024),
    card: `${R}/oenoboost/main2.webp`,
    layout: "wide",
    gallery: [
      shot(`${R}/oenoboost/main.webp`, 680, 1490),
      shot(`${R}/oenoboost/oenoboost-map-france.webp`, 690, 1480),
      shot(`${R}/oenoboost/oenoboost-map-region.webp`, 686, 1484),
      shot(`${R}/oenoboost/oenoboost-map-bordeaux.webp`, 2940, 1670),
      shot(`${R}/oenoboost/oenoboost-map-rhone.webp`, 2940, 1672),
      shot(`${R}/oenoboost/oenoboost-vinification.webp`, 2940, 1668),
      shot(`${R}/oenoboost/oenoboost-degustation.webp`, 2940, 1672),
      shot(`${R}/oenoboost/oenoboost-profil.webp`, 686, 1486),
      shot(`${R}/oenoboost/oenoboost-menu.webp`, 690, 1490),
    ],
    bg: "#e8dccb",
    fg: "#6b1d2b",
  },
  {
    id: "9",
    name: "MyTable",
    metaTitle: "MYTABLE – Plateforme full-stack de booking et gestion de missions",
    category: "Plateforme de réservation",
    stackShort: "Supabase Realtime · Resend",
    intro:
      "Plateforme complète où les clients réservent un chef à domicile, gèrent leurs demandes et communiquent en temps réel.",
    summary:
      "MYTABLE est une grosse plateforme B2C/B2B développée à 100% en TypeScript avec Supabase/PostgreSQL. Elle couvre tout le cycle métier\u00a0: acquisition de clients, réservation de chefs, coordination en temps réel, gestion des missions et communication automatisée. Une base technique robuste qui tourne en production et supporte des flux opérationnels complets.",
    stack: ["TypeScript", "Supabase (Auth + Realtime + DB)", "PostgreSQL", "Resend", "APIs tierces"],
    features: [
      "Parcours de réservation complet pour booker un chef à domicile",
      "Système de gestion des réservations avec statut de mission",
      "Messagerie temps réel intégrée via Supabase Realtime",
      "Gestion du menu, du nombre de couverts et du pricing dynamique",
      "Espace chef pour accepter ou refuser les missions reçues",
      "Notifications transactionnelles et communication email via Resend",
      "Synchronisation back-office des données clients, missions et paiements",
      "Architecture modulaire full TypeScript pensée pour évoluer rapidement",
    ],
    tags: ["TypeScript", "Supabase", "PostgreSQL", "Realtime", "Resend"],
    cover: shot(`${R}/mytable/mytable-home.webp`, 1024, 580),
    card: `${R}/mytable/mytable-home.webp`,
    cardPos: "left top",
    layout: "wide",
    gallery: [
      shot(`${R}/mytable/mytable-home.webp`, 1024, 580),
      shot(`${R}/mytable/mytable-1.webp`, 1920, 921),
      shot(`${R}/mytable/mytable-3.webp`, 1920, 1091),
      shot(`${R}/mytable/mytable-4.webp`, 1920, 1094),
      shot(`${R}/mytable/mytable-5.webp`, 1920, 1101),
      shot(`${R}/mytable/mytable-6.webp`, 1920, 1105),
    ],
    bg: "#f2cc48",
    fg: "#1b1b1b",
  },
  {
    id: "13",
    name: "OPOPA Partners",
    metaTitle: "OPOPA PARTNERS – Site trilingue, CMS Insights, SEO et GEO",
    category: "Site corporate et Insights",
    stackShort: "Next.js · CMS Drive · GEO",
    intro:
      "Plateforme d'OPOPA Partners, entre l'Europe et la Chine\u00a0: services, learning expeditions, Insights publiés depuis Google Drive, version chinoise et formulaire protégé par Cloudflare.",
    summary:
      "OPOPA Partners relie des entreprises européennes et chinoises par des learning expeditions, du développement commercial et du sourcing. Le site est en anglais, français et chinois. L'équipe publie les Insights depuis un CMS Google Drive, sans passer par le code\u00a0: un Google Doc, une ligne dans le tableur, et l'article paraît en anglais et en chinois. Le formulaire de contact est protégé par Cloudflare Turnstile. La stratégie SEO et GEO a produit des résultats mesurables en quelques mois\u00a0: les impressions Google sont passées de 264 en septembre 2026 à 609 en octobre, puis 1\u00a0352 en novembre, et 1\u00a0206 sur les 19 premiers jours de décembre. Sur les quatre semaines précédant le 19 décembre, des requêtes hors marque apparaissent déjà en bonne position, dont «\u00a0best greentech outsourcing companies in europe\u00a0» (position moyenne 6,5) et «\u00a0advanced manufacturing relocation europe\u00a0» (position moyenne 4,6).",
    stack: ["Next.js", "CMS Google Drive", "Cloudflare Turnstile", "i18n EN/FR/ZH", "SEO", "GEO"],
    features: [
      "Site corporate pour les services, les industries et les learning expeditions",
      "Insights publiés par l'équipe depuis Google Drive\u00a0: Docs pour le texte, Sheets pour l'index, images dans Drive",
      "Version chinoise du site et des articles, avec bascule de langue",
      "Formulaire de contact protégé par Cloudflare Turnstile contre les robots",
      "Pages services et Insights écrites pour le référencement et pour être citées par les assistants IA",
      "Suivi Search Console\u00a0: impressions en hausse nette de septembre à décembre 2026",
    ],
    tags: ["Next.js", "CMS", "SEO", "GEO", "Chinois", "Cloudflare"],
    cover: shot(`${R}/opopa/opopa-hero.webp`, 2880, 1800),
    card: `${R}/opopa/opopa-hero.webp`,
    cardPos: "left top",
    layout: "wide",
    gallery: [
      shot(`${R}/opopa/opopa-expeditions.webp`, 2880, 1800),
      shot(`${R}/opopa/opopa-insights.webp`, 2880, 1800),
      shot(`${R}/opopa/opopa-article.webp`, 2880, 1800),
      shot(`${R}/opopa/opopa-zh.webp`, 2880, 1800),
      shot(`${R}/opopa/opopa-zh-body.webp`, 2880, 1800),
      shot(`${R}/opopa/opopa-contact.webp`, 2880, 1800),
    ],
    bg: "#f4f0e6",
    fg: "#1a1a1a",
  },
  {
    id: "11",
    name: "C2PA",
    metaTitle: "C2PA – Site de courtage en prêt immobilier, SEO et GEO",
    category: "Site de courtier en crédit",
    stackShort: "Next.js · SEO · GEO",
    intro:
      "Plateforme web du cabinet C2PA, courtier en prêt immobilier à Mouriès, pensée pour présenter l'offre, les taux et les simulateurs, puis transformer la recherche locale en demandes d'étude.",
    summary:
      "C2PA est le site du cabinet de Yoan Panafieu Rus, courtier en crédit et assurances de prêt en Provence. La plateforme présente les solutions de financement, les taux du moment, des simulateurs et des pages locales. Livrée avec le référencement web et le GEO, elle a fait progresser les recherches vers le cabinet dans les mois suivants, puis les demandes envoyées par le formulaire. L'évolution des recherches et des formulaires est comparable à celle de 2MA Conseils.",
    stack: ["Next.js", "Référencement web", "GEO", "Pages locales", "Simulateurs", "Formulaire de contact"],
    features: [
      "Page d'accueil avec taux du moment, appel à l'étude gratuite et prise de contact",
      "Présentation des solutions\u00a0: prêt immobilier, prêt relais, PTZ, rachat de crédits, prêt hypothécaire",
      "Simulateur de crédit immobilier et outil d'optimisation du budget",
      "Pages locales pour les communes de Provence couvertes par le cabinet",
      "Avis clients et contenus pédagogiques pour le référencement",
      "Parcours de demande d'étude, pensé pour le SEO et pour être cité par les assistants IA",
    ],
    tags: ["Next.js", "SEO", "GEO", "Courtage", "Simulateur"],
    cover: shot(`${R}/c2pa/c2pa-hero.webp`, 2880, 1800),
    card: `${R}/c2pa/c2pa-hero.webp`,
    cardPos: "left top",
    layout: "wide",
    gallery: [
      shot(`${R}/c2pa/c2pa-role.webp`, 2880, 1800),
      shot(`${R}/c2pa/c2pa-solutions.webp`, 2880, 1800),
      shot(`${R}/c2pa/c2pa-simulateur.webp`, 2880, 1800),
      shot(`${R}/c2pa/c2pa-avis.webp`, 2880, 1800),
    ],
    bg: "#efe8dc",
    fg: "#2c3324",
  },
  {
    id: "8",
    name: "Koacher",
    metaTitle: "KOACHER B2B – Site web de présentation commerciale",
    category: "Site commercial B2B",
    stackShort: "Webflow · CMS · SEO",
    intro:
      "Site web B2B pour KOACHER, conçu pour présenter l'offre, rassurer les prospects et générer des prises de contact qualifiées.",
    summary:
      "KOACHER B2B est une vitrine commerciale moderne construite avec Webflow pour soutenir l'acquisition de leads. Le site met en avant les services, clarifie le positionnement de la marque et propose un parcours fluide pour transformer les visiteurs en prospects qualifiés.",
    stack: ["Webflow", "CMS Webflow", "Design system", "SEO on-page", "Responsive design"],
    features: [
      "Page d'accueil orientée conversion avec proposition de valeur claire",
      "Sections dédiées aux offres, bénéfices métier et cas d'usage",
      "Architecture de contenu pensée pour un parcours prospect B2B",
      "Composants visuels réutilisables pour accélérer les évolutions",
      "Mise en page responsive optimisée desktop, tablette et mobile",
      "Intégration de formulaires de contact pour la génération de leads",
      "Optimisation SEO on-page (titres, structure, lisibilité)",
      "Temps de chargement amélioré grâce à des visuels compressés",
    ],
    tags: ["Webflow", "B2B", "CMS", "Landing Page", "Responsive"],
    cover: shot(`${R}/koacher/koacher-b2b-1.webp`, 1920, 1078),
    card: `${R}/koacher/koacher-b2b-1.webp`,
    layout: "tall",
    gallery: [
      shot(`${R}/koacher/koacher-b2b-2.webp`, 1920, 1086),
      shot(`${R}/koacher/koacher-b2b-3.webp`, 1920, 1081),
      shot(`${R}/koacher/koacher-b2b-4.webp`, 1920, 1081),
      shot(`${R}/koacher/koacher-b2b-5.webp`, 1920, 1085),
      shot(`${R}/koacher/koacher-b2b-6.webp`, 1920, 1080),
      shot(`${R}/koacher/koacher-b2b-7.webp`, 1920, 1079),
    ],
    bg: "#151517",
    fg: "#f0efeb",
  },
  {
    id: "14",
    name: "CRM OPOPA",
    metaTitle: "CRM OPOPA – CRM commercial auto-hébergé, IA et sourcing",
    category: "CRM commercial auto-hébergé",
    stackShort: "CRM · IA · Sourcing",
    intro:
      "CRM d'OPOPA Partners pour le démarchage\u00a0: entreprises, contacts, opportunités, assistant IA et sourcing, hébergé sur le serveur de l'entreprise.",
    summary:
      "OPOPA Partners pilote son démarchage dans un CRM auto-hébergé, déployé sur le serveur de l'entreprise plutôt que dans un SaaS externe. L'équipe y suit les entreprises, les personnes, les opportunités, les tâches et les campagnes. Un assistant IA intégré crée des fiches, prépare des workflows et interroge le pipeline. Le sourcing alimente le CRM\u00a0: les entreprises identifiées pour la prospection arrivent dans le même espace que le suivi commercial. L'accès passe par un domaine dédié, derrière Cloudflare, avec base PostgreSQL, Redis et sauvegarde quotidienne. Les données commerciales restent sur l'infrastructure de l'entreprise.",
    stack: ["CRM auto-hébergé", "Assistant IA", "Sourcing", "PostgreSQL", "Cloudflare", "Serveur dédié"],
    features: [
      "Pipeline commercial\u00a0: entreprises, personnes, opportunités, tâches et notes",
      "Assistant IA dans le CRM pour créer une fiche, préparer un workflow ou interroger le pipe",
      "Connexion MCP pour brancher l'assistant sur les outils de l'équipe",
      "Sourcing intégré\u00a0: les entreprises ciblées pour le démarchage rejoignent le CRM",
      "Automatisations et campagnes pour le suivi commercial",
      "Déploiement auto-hébergé sur le serveur de l'entreprise, avec sauvegarde quotidienne",
    ],
    tags: ["CRM", "IA", "Sourcing", "Self-hosted", "Démarchage"],
    cover: shot(`${R}/opopa-crm/crm-pipeline.webp`, 2880, 1800),
    card: `${R}/opopa-crm/crm-pipeline.webp`,
    cardPos: "left top",
    layout: "wide",
    gallery: [
      shot(`${R}/opopa-crm/crm-login.webp`, 2880, 1800),
      shot(`${R}/opopa-crm/crm-assistant.webp`, 2880, 1800),
      shot(`${R}/opopa-crm/crm-ai.webp`, 2880, 1800),
    ],
    bg: "#141414",
    fg: "#f2f2f2",
    status: "En production",
  },
  {
    id: "15",
    name: "Serveur OPOPA",
    metaTitle: "SERVEUR OPOPA – Infrastructure auto-hébergée, IA locale et agents",
    category: "Infrastructure d'entreprise",
    stackShort: "Dokploy · IA locale · Agents",
    intro:
      "Serveur d'entreprise auto-hébergé\u00a0: déploiements, CRM, IA locale et agents qui tournent en continu pour la société.",
    summary:
      "L'infrastructure d'OPOPA Partners tourne sur un serveur dédié, géré comme un environnement d'entreprise. La machine est un MINISFORUM AI X1-255\u00a0: AMD Ryzen 7 255 (8 cœurs / 16 threads, jusqu'à 4,9 GHz), 32 Go DDR5, SSD M.2 512 Go, HDMI, DisplayPort et USB4 en 4K à 120 Hz, Ethernet 2,5G, Wi-Fi 7 et Bluetooth 5.4. Dokploy orchestre les services. Le CRM commercial, le proxy et le tunnel Cloudflare y sont déployés. Une IA locale tourne sur la machine, et des agents travaillent en continu pour l'entreprise, dont la production des Insights à partir de la Search Console et du CMS. Les accès d'administration restent derrière Cloudflare Access. L'ensemble est supervisé comme une infrastructure de production, pas comme un assemblage ponctuel.",
    stack: ["MINISFORUM AI X1-255", "Dokploy", "IA locale", "Agents", "Cloudflare", "Docker"],
    features: [
      "Mini PC MINISFORUM AI X1-255\u00a0: Ryzen 7 255, 32 Go DDR5, SSD 512 Go, 2,5G LAN, Wi-Fi 7",
      "Dokploy pour déployer et faire tourner les services de l'entreprise",
      "CRM commercial auto-hébergé, joignable sur son propre domaine",
      "IA locale sur la machine, utilisée par les agents internes",
      "Agents en continu, dont la veille et la publication des Insights",
      "Tunnel et accès Cloudflare, bases non exposées sur Internet, sauvegardes",
    ],
    tags: ["Self-hosted", "Dokploy", "IA locale", "Agents", "Infrastructure"],
    cover: shot(`${R}/serveur/serveur-hero.webp`, 2880, 1800),
    card: `${R}/serveur/serveur-hero.webp`,
    layout: "wide",
    gallery: [
      shot(`${R}/serveur/serveur-crm.webp`, 2880, 1800),
      shot(`${R}/serveur/serveur-assistant.webp`, 2880, 1800),
    ],
    bg: "#121214",
    fg: "#ececec",
    status: "En production",
  },
  {
    id: "6",
    name: "Kivaiakids",
    metaTitle: "KIVAIAKIDS – Plateforme éducative multilingue pour enfants",
    category: "Plateforme éducative",
    stackShort: "Next.js · Supabase",
    intro:
      "Plateforme complète d'apprentissage des langues pour enfants avec interface professeur dédiée et système de gestion de contenu.",
    summary:
      "KIVAIAKIDS révolutionne l'apprentissage des langues pour les enfants avec une plateforme complète qui donne aux professeurs tous les outils nécessaires pour créer des cours engageants. L'interface professeur permet de gérer facilement le contenu, tandis que les enfants bénéficient d'une expérience d'apprentissage moderne et interactive.",
    stack: ["Next.js", "Supabase (auth + base de données)", "TailwindCSS", "Upload de fichiers", "Système de cours"],
    features: [
      "Interface professeur complète avec éditeur de cours intégré",
      "Système de création de cours avec éditeur de texte avancé (type Word)",
      "Upload et gestion de livres, audios et documents multimédias",
      "Organisation des cours par niveaux et catégories",
      "Interface élève intuitive et gamifiée",
      "Système de progression et de suivi des apprentissages",
      "Gestion des utilisateurs (professeurs et élèves)",
      "Design responsive optimisé pour tablettes et mobiles",
    ],
    tags: ["Next.js", "Supabase", "CMS", "Upload", "Multi-média"],
    cover: shot(`${R}/kivaiakidsMain.webp`, 1536, 1024),
    card: `${R}/kivaiakidsMain.webp`,
    layout: "wide",
    gallery: [
      shot(`${R}/kivaiakids1.webp`, 2940, 1662),
      shot(`${R}/kivaiakids2.webp`, 2940, 1660),
      shot(`${R}/kivaiakids3.webp`, 2938, 1662),
      shot(`${R}/kivaiakids4.webp`, 2938, 1662),
      shot(`${R}/kivaiakids5.webp`, 2940, 1654),
      shot(`${R}/kivaiakids6.webp`, 2940, 1658),
    ],
    bg: "#d9e9da",
    fg: "#1f5e3b",
  },
  {
    id: "1",
    name: "Avenirea",
    metaTitle: "AVENIREA – Plateforme d'orientation post-bac automatisée",
    category: "MVP d'orientation avec IA",
    stackShort: "Next.js · Stripe · GPT-4",
    intro: "Test d'orientation intelligent, automatisé et monétisé.",
    summary:
      "AVENIREA est un MVP complet conçu pour aider des lycéens à découvrir leur profil d'orientation. Le test repose sur une logique métier précise (modèle RIASEC), combinée à une base de données de formations et métiers. Une synthèse personnalisée est générée via GPT-4, puis monétisée à travers un système de déblocage sécurisé.",
    stack: ["Next.js", "Supabase (auth + base de données)", "Stripe", "GPT-4", "TailwindCSS"],
    features: [
      "Calcul du profil RIASEC selon les réponses de l'utilisateur",
      "Base de données structurée des filières et métiers associés",
      "Résumé personnalisé généré automatiquement via GPT-4 (OpenAI API)",
      "Prédictions de métiers et parcours d'études supérieures adaptés",
      "Blocage intelligent du résultat final, déverrouillé après paiement Stripe",
      "Interface fluide et responsive, optimisée pour desktop et mobile",
    ],
    tags: ["Next.js", "Supabase", "Stripe", "GPT-4"],
    cover: shot(`${R}/AvenireaMain.webp`, 1693, 929),
    card: `${R}/AvenireaMain.webp`,
    layout: "tall",
    gallery: [
      shot(`${R}/avenirea1.webp`, 2938, 1664),
      shot(`${R}/avenirea2.webp`, 2940, 1666),
      shot(`${R}/avenirea3.webp`, 2940, 1662),
      shot(`${R}/avenirea4.webp`, 2938, 1664),
      shot(`${R}/avenireamobile.webp`, 676, 1456),
    ],
    bg: "#d7eeee",
    fg: "#0f4c5c",
  },
  {
    id: "2",
    name: "Musiclinks",
    metaTitle: "MUSICLINKS – Plateforme de mise en relation pour artistes et prestataires",
    category: "Marketplace mobile-first",
    stackShort: "Next.js · Messagerie temps réel",
    intro:
      "Marketplace mobile-first où artistes et prestataires peuvent créer un compte, se faire repérer, liker des profils et échanger directement via messagerie.",
    summary:
      "MUSICLINKS est une plateforme complète de mise en relation dans le monde de la musique. Pensée pour mobile, elle permet à des utilisateurs de se découvrir, liker des profils, et discuter en direct. Le tout repose sur une architecture full stack légère et rapide, avec une vraie logique produit, un design épuré, et une expérience fluide dès la version 1.",
    stack: ["Next.js", "Supabase (auth, base de données, messaging)", "TailwindCSS", "Realtime messaging", "Auth multi-rôle"],
    features: [
      "Inscription & création de compte utilisateur",
      "Deux types de profils\u00a0: Artistes visibles dans un catalogue spécifique, Prestataires dans un autre catalogue",
      "Interface pensée mobile-first, fluide et rapide",
      "Système de like entre utilisateurs pour repérage ou coup de cœur",
      "Messagerie directe intégrée (type chat), connectée à Supabase",
      "Interface de profil\u00a0: bio, photos, disponibilité, etc.",
    ],
    tags: ["Next.js", "Supabase", "Realtime Messaging", "Mobile-first", "Marketplace"],
    cover: shot(`${R}/musiclinkscover-1600.jpg`, 1600, 820),
    card: `${R}/musiclinkscover-1600.jpg`,
    layout: "wide",
    gallery: [
      shot(`${R}/musiclinksreal.webp`, 682, 1474),
      shot(`${R}/musiclinksreal2.webp`, 678, 1472),
      shot(`${R}/musiclinksreal3.webp`, 680, 1468),
      shot(`${R}/musiclinksreal4.webp`, 1800, 1019),
      shot(`${R}/musiclinksreal5.webp`, 682, 1472),
    ],
    bg: "#1a1626",
    fg: "#e9e4ff",
  },
  {
    id: "3",
    name: "Getlazo",
    metaTitle: "GETLAZO – Marketplace de Loyalty Tests",
    category: "Marketplace de loyalty tests",
    stackShort: "Next.js · Node.js · Stripe",
    intro: "Plateforme complète pour orchestrer, vendre et gérer des tests de fidélité.",
    summary:
      "Plus de 1 000 tests réalisés en 6 mois. Process 100 % automatisé après onboarding client. Temps moyen de livraison\u00a0: moins de 12 h. ROI immédiat\u00a0: plateforme monétisée dès le premier mois.",
    stack: ["React.js (Next.js)", "Node.js + Express", "PostgreSQL", "Stripe", "EmailJS + Intercom", "Admin Panel"],
    features: [
      "Chat asynchrone entre clients & testeurs (modération intégrée)",
      "Catalogue dynamique avec filtres (sexe, prix, dispo…)",
      "Système d'attribution intelligent selon critères clients",
      "Workflow complet de mission\u00a0: création → validation → feedback",
      "Dashboard interne\u00a0: suivi des commandes, performances testeurs, stats mensuelles",
      "Paiement sécurisé avec Stripe + logique conditionnelle de release (test validé ou non)",
      "Gestion fine des permissions & statuts (admin, checker, client)",
      "Système de support automatisé avec Intercom",
    ],
    tags: ["Marketplace", "React", "PostgreSQL", "Stripe", "Backend Custom"],
    cover: shot(`${R}/lazo5.webp`, 1800, 1020),
    card: `${R}/lazo1.webp`,
    layout: "phone",
    gallery: [
      shot(`${R}/lazo1.webp`, 682, 1430),
      shot(`${R}/lazo2.webp`, 678, 1468),
      shot(`${R}/lazo3.webp`, 680, 1474),
      shot(`${R}/lazo4.webp`, 674, 1464),
    ],
    bg: "#f3e3ea",
    fg: "#7a1f45",
  },
  {
    id: "7",
    name: "Fast Consulting",
    metaTitle: "FAST CONSULTING – Plateforme d'automatisation des démarches administratives",
    category: "Automatisation administrative",
    stackShort: "Next.js 14 · Supabase · Stripe",
    intro:
      "Application web permettant d'automatiser les démarches administratives avec questionnaire intelligent, paiement sécurisé et notifications email.",
    summary:
      "FAST CONSULTING automatise entièrement la gestion des démarches administratives\u00a0: du questionnaire client au paiement, jusqu'à la notification de l'entreprise. Architecture moderne avec Next.js 14, base de données temps réel Supabase, paiements sécurisés Stripe et emails transactionnels via Hostinger. Une solution complète déployée sur Vercel pour des performances optimales.",
    stack: [
      "Next.js 14 (App Router)",
      "Supabase (auth + base de données)",
      "Stripe (paiement)",
      "Hostinger (email SMTP)",
      "Vercel (déploiement)",
      "TailwindCSS",
    ],
    features: [
      "Formulaire dynamique multi-étapes avec validation en temps réel",
      "Système de questionnaire intelligent adaptatif selon le type de démarche",
      "Intégration Stripe pour paiement sécurisé avec confirmation instantanée",
      "Envoi automatique d'emails récapitulatifs via Hostinger SMTP",
      "Notification email entreprise avec toutes les réponses du questionnaire formatées",
      "Dashboard de gestion des demandes avec statuts en temps réel",
      "Stockage sécurisé des données dans Supabase avec politique de confidentialité RGPD",
      "Interface responsive optimisée mobile et desktop",
      "Système de suivi des demandes pour les clients",
      "Gestion des pièces justificatives et documents administratifs",
    ],
    tags: ["Next.js", "Supabase", "Stripe", "Email automation", "Vercel"],
    cover: shot(`${R}/fast-consulting.webp`, 1800, 896),
    card: `${R}/fast-consulting.webp`,
    cardPos: "left center",
    layout: "wide",
    gallery: [],
    bg: "#dcf0f4",
    fg: "#0c5a6b",
  },
  {
    id: "5",
    name: "Blue Garden",
    metaTitle: "BLUE GARDEN – Site vitrine associatif en React",
    category: "Site vitrine associatif",
    stackShort: "React · Vite · EmailJS",
    intro: "Site vitrine simple et élégant pour une association, avec page contact et section événements.",
    summary:
      "Un site vitrine moderne et rapide pour l'association BLUE GARDEN, pensé pour être maintenu sans back-end lourd, avec un système simple pour publier des événements.",
    stack: ["React", "Vite", "TailwindCSS", "EmailJS (contact)", "Static content"],
    features: [
      "Design responsive et épuré",
      "Formulaire de contact avec envoi d'e-mail",
      "Section Événements\u00a0: ajout/modification simple sans base de données",
      "Pages statiques performantes (SEO-ready)",
    ],
    tags: ["React", "Responsive", "Contact", "CMS-less"],
    cover: shot(`${R}/BlueGardenMain.webp`, 1693, 929),
    card: `${R}/BlueGardenMain.webp`,
    layout: "tall",
    gallery: [
      shot(`${R}/bluegarden1.webp`, 2938, 1668),
      shot(`${R}/bluegarden2.webp`, 2928, 1664),
      shot(`${R}/bluegarden3.webp`, 2924, 1664),
    ],
    bg: "#e2eafb",
    fg: "#1d3f8f",
  },
  {
    id: "4",
    name: "Musiclinks Landing",
    metaTitle: "MUSICLINKS – Landing page d'inscription connectée à Supabase",
    category: "Landing page connectée",
    stackShort: "Next.js · Supabase",
    intro:
      "Landing page d'inscription avec création de compte automatisée, vidéo intégrée, et base connectée pour une plateforme musicale professionnelle.",
    summary:
      "Un projet simple mais complet, livré avec logique de back-end connectée. Le client peut suivre les préinscriptions, gérer ses utilisateurs et continuer à faire évoluer la plateforme en toute autonomie grâce à la documentation fournie.",
    stack: ["Next.js", "Supabase (auth + DB)", "Player vidéo intégré", "TailwindCSS"],
    features: [
      "Page responsive avec vidéo intégrée pour présenter le projet",
      "Formulaire de préinscription connecté à Supabase",
      "Création automatique de comptes utilisateurs dans la base",
      "Stockage structuré des leads / inscrits",
      "Interface pensée pour être autonome côté client",
      "Formation de l'équipe MUSICLINKS\u00a0: explication du fonctionnement de la base, création de tutoriels simples (SQL, dashboard), accompagnement sur les requêtes pour exploitation quotidienne",
    ],
    tags: ["Next.js", "Supabase", "Auth", "Video player", "SQL client training"],
    cover: shot(`${R}/musiclinkslanding2.webp`, 1800, 1024),
    card: `${R}/musiclinkslanding2.webp`,
    layout: "wide",
    gallery: [shot(`${R}/musicklinkslanding.webp`, 1800, 571)],
    bg: "#0f0f16",
    fg: "#cfc8ff",
  },
  {
    id: "12",
    name: "2MA Conseils",
    metaTitle: "2MA CONSEILS – Site de gestion de patrimoine, SEO et GEO",
    category: "Site de conseiller en patrimoine",
    stackShort: "Next.js · SEO · GEO",
    intro:
      "Plateforme web du cabinet 2MA Conseils, gestion de patrimoine à Marennes, conçue pour expliquer la méthode, rassurer et obtenir des demandes de rendez-vous.",
    summary:
      "2MA Conseils est le site du cabinet de Mathieu Montillet, conseiller en gestion de patrimoine au sud de Lyon. La plateforme présente le métier, les étapes de vie, la méthode en quatre temps, un simulateur d'épargne et un formulaire de rendez-vous. Livrée avec le référencement web et le GEO, elle a fait progresser les recherches vers le cabinet dans les mois suivants, puis les demandes envoyées par le formulaire. L'évolution des recherches et des formulaires est comparable à celle de C2PA.",
    stack: ["Next.js", "Référencement web", "GEO", "Simulateur", "Formulaire de contact"],
    features: [
      "Page d'accueil qui présente le cabinet, le fondateur et la prise de rendez-vous",
      "Parcours par étapes de vie\u00a0: bâtir, protéger, développer, préparer, transmettre",
      "Méthode en quatre étapes, de la découverte au suivi annuel",
      "Simulateur d'épargne pour illustrer l'effet des versements dans le temps",
      "FAQ et contenus de réassurance, dont les informations ORIAS",
      "Formulaire de rappel, pensé pour le SEO et pour être cité par les assistants IA",
    ],
    tags: ["Next.js", "SEO", "GEO", "Patrimoine", "Formulaire"],
    cover: shot(`${R}/2ma/2ma-hero.webp`, 2880, 1800),
    card: `${R}/2ma/2ma-hero.webp`,
    cardPos: "left top",
    layout: "wide",
    gallery: [
      shot(`${R}/2ma/2ma-metier.webp`, 2880, 1800),
      shot(`${R}/2ma/2ma-methode.webp`, 2880, 1800),
      shot(`${R}/2ma/2ma-simulateur.webp`, 2880, 1800),
      shot(`${R}/2ma/2ma-faq.webp`, 2880, 1800),
      shot(`${R}/2ma/2ma-contact.webp`, 2880, 1800),
    ],
    bg: "#f3efe6",
    fg: "#1c2430",
  },
];

const AGENTS: Omit<Case, "type" | "href">[] = [
  {
    id: "1",
    name: "Agent OCR",
    metaTitle: "Agent OCR intelligent pour conversion PDF vers Excel",
    category: "PDF vers Excel avec GPT Vision",
    stackShort: "Python · GPT Vision · FastAPI",
    intro:
      "Extrait automatiquement des tableaux depuis des PDF identiques et génère un Excel propre, prêt à l'analyse.",
    summary:
      "Notre agent OCR utilise la vision GPT pour analyser des PDF et extraire des données structurées. Hébergé sur Render, accessible 24/7 sans installation client.",
    stack: ["Python", "OpenAI GPT Vision", "pandas", "FastAPI", "Render"],
    features: [
      "Analyse intelligente des PDF avec GPT Vision",
      "Extraction automatique des tableaux et données",
      "Génération d'Excel avec mise en forme optimisée",
      "API REST accessible en ligne",
      "Aucune installation client requise",
      "Hébergement cloud sur Render",
    ],
    tags: ["Python", "OpenAI GPT Vision", "FastAPI", "Render"],
    cover: shot(`${R}/OCR1.webp`, 1800, 940),
    card: `${R}/OCR1.webp`,
    layout: "wide",
    gallery: [shot(`${R}/OCR2.webp`, 1800, 1653)],
    bg: "#171a2c",
    fg: "#c8c2ff",
    status: "En production",
  },
  {
    id: "2",
    name: "Reporting Notion",
    metaTitle: "Agent de Reporting Automatisé sur Notion",
    category: "Agent de reporting automatisé",
    stackShort: "Python · SQL · Notion API",
    intro:
      "Récupère les données d'une base client, calcule les stats et comparaisons hebdos, et publie un rapport structuré dans Notion.",
    summary:
      "Cet agent transforme vos données brutes en un rapport clair, visuel et personnalisé livré chaque semaine directement dans votre espace Notion. Il se connecte à vos bases existantes, analyse en profondeur vos indicateurs clés et vous présente uniquement l'essentiel\u00a0: chiffres précis, tendances et recommandations. Idéal pour prendre des décisions rapides sans perdre de temps dans les extractions et les tableurs.",
    stack: ["Python", "PostgreSQL / MySQL", "Notion API", "Automatisation sur mesure"],
    features: [
      "Connexion automatique à vos bases de données existantes",
      "Analyse hebdomadaire détaillée et sur mesure",
      "Visualisation claire et synthétique directement dans Notion",
      "Suivi des tendances et comparaison avec les périodes précédentes",
      "Disponible 24/7, sans intervention manuelle",
      "Rapports adaptables à vos besoins et à votre secteur",
    ],
    tags: ["Python", "PostgreSQL/MySQL", "Notion API", "Automatisation"],
    cover: shot(`${R}/reporting1.1.webp`, 1800, 1212),
    card: `${R}/reporting1.1.webp`,
    cardPos: "left top",
    layout: "wide",
    gallery: [
      shot(`${R}/reporting1.2.webp`, 1132, 724),
      shot(`${R}/reporting1.3.webp`, 1800, 1187),
      shot(`${R}/reporting1.4.webp`, 1800, 1096),
    ],
    bg: "#efede6",
    fg: "#37352f",
    status: "En production",
  },
  {
    id: "3",
    name: "AutoReach",
    metaTitle: "Agent AutoReach – Envoi d'e-mails instantané",
    category: "Envoi d'e-mails instantané",
    stackShort: "Python · SMTP · HTML",
    intro: "Envoie des emails personnalisés et soignés à partir d'une liste, avec suivi simple des envois.",
    summary:
      "Nous avons créé cet agent pour un client qui avait besoin d'envoyer rapidement des centaines d'e-mails personnalisés. En quelques secondes, AutoReach prend une simple liste de destinataires, y applique un e-mail HTML soigné et conforme à son image de marque, puis l'envoie à tout le monde en un éclair. Résultat\u00a0: des campagnes professionnelles prêtes en quelques minutes et un gain de temps colossal.",
    stack: ["Python", "SMTP Automation", "HTML/CSS", "CSV/Excel Processing"],
    features: [
      "Envoi massif d'e-mails en moins d'une seconde",
      "Personnalisation du contenu et respect du branding",
      "Compatible avec n'importe quelle liste de contacts (CSV, Excel)",
      "Modèles HTML élégants et responsive",
      "Aucune installation requise, tout est automatisé",
    ],
    tags: ["Python", "SMTP Automation", "HTML/CSS", "CSV/Excel"],
    cover: shot(`${R}/autoreach1.webp`, 1188, 858),
    card: `${R}/autoreach1.webp`,
    layout: "tall",
    gallery: [shot(`${R}/autoreach2.webp`, 1800, 1384), shot(`${R}/autoreach3.webp`, 1722, 1382)],
    bg: "#1d2340",
    fg: "#ffc2cd",
    status: "En production",
  },
  {
    id: "4",
    name: "Factur-X",
    metaTitle: "Générateur automatique de factures Factur-X",
    category: "Générateur de factures conformes",
    stackShort: "Python · PDF · XML",
    intro: "Crée des factures au format Factur‑X (PDF + XML) prêtes pour l'e‑facturation.",
    summary:
      "Nous avons développé un générateur complet de factures au format Factur-X, intégrant un fichier XML directement dans le PDF afin de répondre aux normes en vigueur. L'outil permet de créer en quelques secondes des factures professionnelles, parfaitement mises en page, compatibles avec les systèmes de comptabilité et les plateformes de déclaration. Un historique intégré facilite la réutilisation des informations vendeur ou client, pour un gain de temps majeur à chaque nouvelle facture.",
    stack: ["Python", "Génération PDF", "Intégration XML", "Format Factur-X", "Base de données historique"],
    features: [
      "Génération de factures 100 % conformes Factur-X",
      "PDF avec intégration XML validée",
      "Historique des factures et réutilisation des données",
      "Personnalisation complète vendeur/client",
      "Création instantanée et export direct",
    ],
    tags: ["Python", "Génération PDF", "Intégration XML", "Factur-X"],
    layout: "poster",
    gallery: [],
    bg: "#e6e2d3",
    fg: "#2b2a25",
    status: "Beta",
  },
];

export const CASES: Case[] = [
  ...WEB.map((c) => ({ ...c, type: "web" as const, href: `/project/${c.id}` })),
  ...AGENTS.map((c) => ({ ...c, type: "agent" as const, href: `/agent/${c.id}` })),
];

export const WEB_CASES = CASES.filter((c) => c.type === "web");
export const AGENT_CASES = CASES.filter((c) => c.type === "agent");

export function findCase(type: CaseType, id: string | undefined) {
  return CASES.find((c) => c.type === type && c.id === id);
}

/** Next case in index order (wraps around). */
export function nextCase(current: Case) {
  const i = CASES.indexOf(current);
  return CASES[(i + 1) % CASES.length];
}

/** "Supabase (Auth + DB)" → "Supabase": short labels for big type. */
export const stackLabel = (s: string) => s.replace(/\s*\(.*?\)\s*/g, "").trim();

export const typeLabel = (_type: CaseType, locale: Locale = "fr") =>
  locale === "en" ? "Project" : "Projet";

/** Localized display fields for case studies (EN overlays; FR is the source). */
const EN_CASE: Record<string, Partial<Pick<Case, "category" | "metaTitle" | "intro" | "summary">>> = {
  "web:10": {
    category: "E-learning app",
    metaTitle: "OENOBOOST – Educational app about the world of wine",
    intro: "Educational wine web app: interactive map of French vineyards (Mapbox), learning modules, guided tasting tool and gamified quizzes with premium subscription.",
    summary: "OenoBoost is a full e-learning platform dedicated to wine, built in TypeScript with Supabase. It includes an interactive map of French appellations via Mapbox, learning modules, a visual tasting tool, gamified quizzes and a Stripe premium subscription. An ambitious, bilingual, mobile-first product monetised from launch.",
  },
  "web:9": {
    category: "Booking platform",
    metaTitle: "MYTABLE – Full-stack booking and mission management platform",
    intro: "Full platform where clients book a chef at home, manage requests and communicate in realtime.",
    summary: "MYTABLE is a large B2C/B2B platform built fully in TypeScript with Supabase/PostgreSQL. It covers the full business cycle: client acquisition, chef booking, realtime coordination, mission management and automated communication.",
  },
  "web:13": {
    category: "Corporate site and Insights",
    metaTitle: "OPOPA PARTNERS – Trilingual site, Insights CMS, SEO and GEO",
    intro: "OPOPA Partners platform between Europe and China: services, learning expeditions, Insights published from Google Drive, a Chinese version and a Cloudflare-protected form.",
    summary: "OPOPA Partners connects European and Chinese companies through learning expeditions, commercial development and sourcing. The site is in English, French and Chinese. The team publishes Insights from a Google Drive CMS, without touching the code: a Google Doc, a spreadsheet row, and the article goes live in English and Chinese. The contact form is protected by Cloudflare Turnstile. The SEO and GEO work produced measurable results within a few months: Google impressions rose from 264 in September 2026 to 609 in October, then 1,352 in November, and 1,206 over the first 19 days of December. In the four weeks before 19 December, non-brand queries already appear in strong positions, including “best greentech outsourcing companies in europe” (average position 6.5) and “advanced manufacturing relocation europe” (average position 4.6).",
  },
  "web:14": {
    category: "Self-hosted sales CRM",
    metaTitle: "OPOPA CRM – Self-hosted sales CRM, AI and sourcing",
    intro: "OPOPA Partners CRM for outreach: companies, contacts, opportunities, an AI assistant and sourcing, hosted on the company server.",
    summary: "OPOPA Partners runs outreach in a self-hosted CRM, deployed on the company server rather than an external SaaS. The team tracks companies, people, opportunities, tasks and campaigns. An integrated AI assistant creates records, prepares workflows and queries the pipeline. Sourcing feeds the CRM: companies identified for prospecting land in the same space as commercial follow-up. Access goes through a dedicated domain, behind Cloudflare, with PostgreSQL, Redis and a daily backup. Commercial data stays on the company infrastructure.",
  },
  "web:15": {
    category: "Company infrastructure",
    metaTitle: "OPOPA SERVER – Self-hosted infrastructure, local AI and agents",
    intro: "Self-hosted company server: deployments, CRM, local AI and agents that run continuously for the business.",
    summary: "OPOPA Partners infrastructure runs on a dedicated server, operated as a company environment. The machine is a MINISFORUM AI X1-255: AMD Ryzen 7 255 (8 cores / 16 threads, up to 4.9 GHz), 32 GB DDR5, 512 GB M.2 SSD, HDMI, DisplayPort and USB4 at 4K 120 Hz, 2.5G Ethernet, Wi-Fi 7 and Bluetooth 5.4. Dokploy orchestrates the services. The sales CRM, proxy and Cloudflare tunnel are deployed there. Local AI runs on the machine, and agents work continuously for the company, including Insight production from Search Console and the CMS. Admin access stays behind Cloudflare Access. The whole stack is run as production infrastructure.",
  },
  "web:11": {
    category: "Mortgage broker website",
    metaTitle: "C2PA – Mortgage broker website, SEO and GEO",
    intro: "Website for C2PA, a mortgage broker in Mouriès, built to present the offer, current rates and simulators, then turn local searches into study requests.",
    summary: "C2PA is the website of Yoan Panafieu Rus, a credit and loan-insurance broker in Provence. It presents financing solutions, current rates, simulators and local pages. Delivered with web SEO and GEO, it increased searches for the firm in the following months, then form requests. The rise in searches and form fills is comparable to 2MA Conseils.",
  },
  "web:12": {
    category: "Wealth advisory website",
    metaTitle: "2MA CONSEILS – Wealth advisory website, SEO and GEO",
    intro: "Website for 2MA Conseils, a wealth management firm in Marennes, built to explain the method, build trust and collect appointment requests.",
    summary: "2MA Conseils is the website of Mathieu Montillet, a wealth adviser south of Lyon. It presents the practice, life stages, a four-step method, a savings simulator and an appointment form. Delivered with web SEO and GEO, it increased searches for the firm in the following months, then form requests. The rise in searches and form fills is comparable to C2PA.",
  },
  "web:8": {
    category: "Loyalty-test marketplace",
    intro: "Marketplace connecting brands and testers for loyalty tests.",
  },
  "web:7": {
    category: "Mobile-first marketplace",
  },
  "web:6": {
    category: "Orientation MVP",
  },
  "web:5": {
    category: "B2B commercial site",
  },
  "web:4": {
    category: "Education platform",
  },
  "web:3": {
    category: "Brochure site",
  },
  "web:2": {
    category: "Landing page",
  },
  "agent:1": { category: "PDF to Excel" },
  "agent:2": { category: "Reporting agent" },
  "agent:3": { category: "Email" },
  "agent:4": { category: "Invoicing" },
  "agent:5": { category: "Admin automation" },
  "agent:6": { category: "Personalised summary" },
};

export function localizeCase(item: Case, locale: Locale): Case {
  if (locale !== "en") return item;
  const patch = EN_CASE[`${item.type}:${item.id}`];
  return patch ? { ...item, ...patch } : item;
}

