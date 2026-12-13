import type { Messages } from './en'

const fr: Messages = {
  meta: {
    title: 'Mohamed Amir Ammar | Ingénieur IA et ingénieur logiciel',
    description:
      'Ingénieur logiciel à Sousse, en Tunisie. Je développe des logiciels métier en TypeScript et des agents LLM open source en Python : LangGraph, RAG hybride sur pgvector, outils MCP et évaluations en CI.',
  },
  a11y: {
    skip: 'Aller au contenu',
    mainNav: 'Navigation principale',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    toLight: 'Passer au thème clair',
    toDark: 'Passer au thème sombre',
    language: 'Langue',
    switchLang: 'Read in English',
    newTab: '(s’ouvre dans un nouvel onglet)',
    home: 'Mohamed Amir Ammar, retour en haut',
  },
  nav: {
    home: 'Accueil',
    about: 'Profil',
    experience: 'Expérience',
    projects: 'Projets',
    skills: 'Compétences',
    contact: 'Contact',
  },
  hero: {
    role: 'Ingénieur IA | Ingénieur logiciel',
    location: 'Sousse, Tunisie',
    headline: 'Je développe des logiciels métier, et des agents LLM qui répondent à partir des sources.',
    intro:
      'Chez SMCP, je conçois et mets en production le CRM commercial et une boutique B2B de bout en bout, du schéma PostgreSQL et des API NestJS jusqu’aux écrans React et aux déploiements Docker. En parallèle, je développe des agents IA open source en Python avec LangGraph, un RAG hybride sur pgvector et des outils MCP, et je les mesure avec des jeux d’évaluation exécutés en CI.',
    contact: 'Me contacter',
    cv: 'Télécharger le CV',
  },
  trace: {
    title: 'Trace d’agent',
    caption: 'Exemple d’exécution sur les données de démo de chaque dépôt',
    replay: 'Rejouer',
    tabs: {
      support: 'Agent de support',
      quote: 'Quote Copilot',
    },
    support: [
      { node: 'input', text: 'chnowa el prix mta3 Tessio ANC 700?', note: 'arabe tunisien, écrit en arabizi' },
      { node: 'guardrails', text: 'Aucune injection ni abus détecté' },
      { node: 'router', text: 'Échange simple, envoyé au petit modèle', note: 'gpt-oss-20b' },
      { node: 'tool', text: 'search_products("Tessio ANC 700")', note: 'via MCP, permissions de la boutique vérifiées' },
      { node: 'verify', text: 'Prix 389.000 TND présent dans les sources' },
      { node: 'answer', text: 'Tessio ANC 700 b 389.000 TND, w mawjoud fel stock.', note: 'réponse dans la langue du client' },
    ],
    quote: [
      { node: 'email', text: 'Could you quote 4 pcs of HDPE plate, 500 x 300 x 10 mm?', note: 'demande reçue en anglais' },
      { node: 'extract', text: 'HDPE, plaque, 500 x 300 x 10 mm, qté 4', note: 'structured output OpenAI vers un schéma Pydantic' },
      { node: 'retrieve', text: 'Fiche technique et devis passés du client', note: 'Pinecone' },
      { node: 'tools', text: 'get_material, search_stock', note: 'les chutes en stock sont vérifiées d’abord' },
      { node: 'price', text: 'price_cut calcule le poids et le prix', note: 'du code classique via MCP, le LLM ne fixe jamais un prix' },
      { node: 'review', text: 'Brouillon en attente de validation humaine', note: 'interrupt LangGraph' },
    ],
  },
  about: {
    title: 'Profil',
    statement:
      'J’ai étudié l’informatique à l’ISSAT Sousse et obtenu mon diplôme d’ingénieur en 2024. Depuis, je travaille surtout sur des logiciels qu’une entreprise utilise chaque jour : un CRM, une boutique, un pipeline de données. Mon travail en IA vient des mêmes habitudes. Un agent n’est utile que s’il est testé, s’il respecte les permissions et s’il dit clairement ce qu’il ne sait pas.',
    approachTitle: 'Ma façon de travailler',
    approach: [
      'J’aime prendre en charge un système du schéma jusqu’au déploiement : les règles métier restent au même endroit et les tests couvrent les parcours réellement utilisés.',
      'Avec les LLM, je laisse au modèle la langue et le jugement. Les prix, le stock et les permissions viennent du code et de la base de données, et chaque réponse doit citer sa source.',
      'Mes agents sont livrés avec des jeux d’évaluation, des questions de test réservées et des traces : je vois l’effet d’un changement sur les scores avant de dire qu’il fonctionne.',
    ],
    facts: {
      based: 'Basé à',
      basedValue: 'Sousse, Tunisie',
      degree: 'Diplôme',
      degreeValue: 'Diplôme d’ingénieur en informatique, ISSAT Sousse, 2024',
      languages: 'Langues',
      languagesValue: 'Arabe (langue maternelle), français, anglais',
    },
  },
  experience: {
    title: 'Expérience',
    jobs: [
      {
        company: 'SMCP',
        place: 'Tunisie',
        role: 'Développeur Full-Stack & Data',
        period: 'mai 2026 – présent',
        summary:
          'SMCP vend et découpe des matières plastiques et métalliques. Je développe ses logiciels internes et ceux destinés aux clients, de bout en bout.',
        items: [
          {
            name: 'CRM SMCP',
            text: 'CRM commercial pour les prospects, les clients, le pipeline, les visites terrain, les devis PDF, le recouvrement et les tableaux de bord. Monorepo TypeScript avec une API NestJS, une app React et un paquet de règles métier partagées.',
            stack: 'TypeScript, NestJS, React, PostgreSQL, Prisma, Docker',
          },
          {
            name: 'LiquiStock',
            text: 'Boutique B2B bilingue qui vend des chutes de métal et de plastique à la pièce, avec son back-office, des contrôles qualité en CI et un pipeline Docker vers la préproduction et la production.',
            stack: 'React Router 7, Drizzle, PostgreSQL, Playwright, Docker, AWS',
          },
          {
            name: 'Base de prospects B2B',
            text: 'Pipeline ETL Python et SQL qui a transformé 3 847 contacts bruts en 822 entreprises B2B qualifiées : dédoublonnées, fusionnées, nettoyées, enrichies via Clay et rattachées aux gammes de produits dans le CRM.',
            stack: 'Python, SQL, Clay',
          },
        ],
      },
      {
        company: 'SIGA',
        place: 'Tunis, Tunisie',
        role: 'Stage de fin d’études',
        period: 'mars 2024 – août 2024',
        summary: '',
        items: [
          {
            name: 'Gestion des appels d’offres',
            text: 'Application web de gestion des appels d’offres en stack MERN (MongoDB, Express.js, React, Node.js).',
            stack: 'MongoDB, Express.js, React, Node.js',
          },
          {
            name: 'Classement des offres',
            text: 'Intégration d’un modèle CNN qui classe et hiérarchise les offres automatiquement, ce qui a accéléré leur évaluation.',
            stack: 'TensorFlow',
          },
        ],
      },
    ],
  },
  projects: {
    title: 'Projets',
    labels: {
      problem: 'Le problème',
      how: 'Fonctionnement',
      results: 'Résultats',
      stack: 'Technologies',
      repo: 'Voir sur GitHub',
      privateRepo: 'Projet d’entreprise, code privé',
      period: 'Période',
    },
    support: {
      name: 'Agent de support IA multilingue',
      period: 'nov. 2026 – déc. 2026',
      kind: 'Open source',
      lead: 'Un agent de support client pour boutiques e-commerce. Il répond en arabe, en arabe tunisien (arabizi compris), en français et en anglais, à l’écrit ou à la voix, en s’appuyant uniquement sur les documents de la boutique et sur ses données de commandes et de stock en temps réel.',
      problem:
        'Les clients des boutiques tunisiennes écrivent en arabe, en arabe tunisien, en français ou en anglais, et l’arabe tunisien arrive souvent en lettres latines (arabizi). Un bot qui devine un prix ou un stock fait plus de mal que de bien : l’agent doit rester dans les données de la boutique et transférer le client à un humain quand il ne trouve pas la réponse.',
      how: [
        'Agent LangGraph avec guardrails en entrée, un routeur qui envoie les échanges simples vers un petit modèle et les plus complexes vers un modèle plus grand, un planificateur, des outils à permissions contrôlées et une vérification en sortie qui rejette tout chiffre absent des sources.',
        'RAG hybride sur PostgreSQL et pgvector : recherche plein texte et vectorielle, reranking multilingue, citations et seuil de confiance en dessous duquel il répond qu’il ne sait pas.',
        'Sept outils (produits, stock, commandes, base de connaissances, tickets, transfert à un humain) exposés via MCP. L’autorisation se fait côté backend, avec row-level security par boutique. Le catalogue d’une nouvelle boutique se charge depuis un seul fichier JSON.',
        'Console d’administration React et widget de chat intégrable de 9 Ko (gzip) avec la voix. Traçage Langfuse avec masquage des données personnelles.',
      ],
      evalIntro:
        'Évalué sur 233 questions en 5 variantes linguistiques, notées par un LLM juge. Les chiffres ci-dessous viennent du jeu de test réservé de 62 questions, en moyenne sur 3 exécutions.',
      passLabel: 'Taux de réussite sur le jeu réservé',
      before: 'Avant',
      after: 'Après',
      metrics: [
        { value: '92,5 %', label: 'Cohérence linguistique' },
        { value: '96,6 %', label: 'Choix d’outil correct' },
        { value: '100 %', label: 'Cas d’injection et d’abus traités' },
      ],
      ops: [
        { value: '431', label: 'Tests backend, plus une évaluation hors ligne, dans GitHub Actions' },
        { value: '3,2 s', label: 'Latence moyenne sur des modèles Groq gratuits (gpt-oss-20b et gpt-oss-120b)' },
        { value: '~0,003 $', label: 'Par conversation, au prix catalogue' },
      ],
      stack: 'Python, FastAPI, LangGraph, PostgreSQL, pgvector, SQLAlchemy, MCP, React, TypeScript, Docker, GitHub Actions, Langfuse, Groq',
      shots: {
        desktop: 'Chat client de la boutique de démo : une question en français sur le stock d’un téléphone, avec des fiches produits, après un échange en arabe',
        mobile: 'Le widget de chat intégrable sur téléphone, qui répond en français',
      },
    },
    quote: {
      name: 'Quote Copilot',
      period: '2026',
      kind: 'Open source',
      lead: 'Un agent qui lit l’e-mail de demande de devis d’un client industriel et prépare un brouillon de devis chiffré. Une personne le relit et le valide avant tout envoi.',
      problem:
        'Les distributeurs de plastiques et de métaux découpés sur mesure reçoivent sans arrêt des demandes de devis courtes et peu structurées. Chacune demande les mêmes étapes : lire les spécifications, trouver la matière, vérifier si une chute convient, calculer le poids et le prix, puis rédiger la réponse.',
      rule: 'Le LLM ne calcule jamais les prix. Il se contente d’extraire les champs dans un schéma Pydantic. Le poids et le prix viennent de l’outil MCP price_cut : chaque chiffre du devis est déterministe et couvert par des tests.',
      how: [
        'Workflow LangGraph avec une interruption human-in-the-loop avant l’envoi, et une mémoire client, pour qu’une demande comme « comme la dernière fois mais en 20 mm » soit comprise.',
        'Recherche Pinecone dans les fiches techniques et les devis passés.',
        'Évaluations en CI à chaque pull request : exactitude des champs, erreur de prix, appels d’outils, coût par demande et latence.',
      ],
      flowLabel: 'Graphe de l’agent',
      stack: 'Python, LangGraph, OpenAI API, MCP, Pinecone, PostgreSQL, Streamlit',
    },
    crm: {
      name: 'CRM SMCP',
      period: '',
      kind: 'Chez SMCP',
      lead: 'La plateforme de gestion commerciale utilisée chaque jour par l’équipe de SMCP, conçue et développée de bout en bout.',
      problem:
        'L’équipe commerciale avait besoin de suivre prospects, clients, affaires, visites terrain, devis et recouvrement dans un seul outil, en français, en anglais et en arabe, chacun ne voyant que les données autorisées par son rôle.',
      how: [
        'Monorepo TypeScript : API NestJS, app React et un paquet partagé pour les règles métier, pour que l’API et les écrans appliquent les mêmes.',
        'Accès par rôles et visibilité des données contrôlés côté serveur. Temps réel avec Socket.IO, exports Excel et PDF, interface FR/EN/AR avec prise en charge de l’écriture de droite à gauche.',
        'Calculateur de poids et de prix couvrant 50 nuances de matière et 7 formes.',
        'Chaque commercial envoie ses e-mails depuis sa propre boîte, avec des identifiants chiffrés en AES-256-GCM. La CI/CD lance les migrations et déploie à chaque push.',
      ],
      flow: ['Prospect', 'Client', 'Affaire', 'Visite terrain', 'Devis PDF', 'Recouvrement'],
      flowLabel: 'Ce que suit le CRM, du premier contact au paiement',
      stack: 'TypeScript, NestJS, React, PostgreSQL, Prisma, Docker',
    },
    liqui: {
      name: 'LiquiStock',
      period: '',
      kind: 'Chez SMCP',
      lead: 'Une boutique B2B bilingue (FR/EN) qui vend des chutes de métal et de plastique à la pièce.',
      problem:
        'Chaque chute est une pièce unique avec ses propres dimensions : la boutique doit afficher les tailles exactes, aider l’acheteur à vérifier qu’une pièce convient, et empêcher deux acheteurs de prendre la même.',
      how: [
        'Catalogue de plus de 5 000 pièces avec filtres, aide au dimensionnement et réservation du stock pendant 15 minutes.',
        'Back-office avec tarifs en masse, export CSV, étiquettes Code128 et leads fournisseurs. Sessions Argon2 et suivi des commandes par e-mail.',
        'Contrôles qualité en CI (typage, Vitest, Playwright avec axe) et pipeline Docker vers la préproduction puis la production, avec tests de fumée et rollback automatique.',
      ],
      requestsLabel: 'Requêtes JavaScript par page',
      requestsBefore: 'Avant',
      requestsAfter: 'Après',
      catalogueValue: '5 000+',
      catalogue: 'pièces au catalogue',
      reservation: 'de réservation du stock par acheteur',
      stack: 'React Router 7, Drizzle, PostgreSQL, Playwright, Docker, AWS',
    },
  },
  skills: {
    title: 'Compétences',
    groups: [
      { name: 'Langages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL'] },
      {
        name: 'IA et ingénierie LLM',
        items: [
          'LangGraph',
          'LangChain',
          'OpenAI API, structured outputs',
          'RAG : recherche hybride pgvector, reranking',
          'Pinecone',
          'MCP',
          'Tool calling',
          'Guardrails',
          'Évaluation de LLM',
          'Langfuse',
          'TensorFlow',
        ],
      },
      {
        name: 'Backend',
        items: ['FastAPI', 'Node.js', 'NestJS', 'Express', 'API REST', 'Pydantic', 'SQLAlchemy', 'Socket.IO', 'Auth JWT', 'RBAC'],
      },
      {
        name: 'Frontend',
        items: ['React', 'React Router 7 (SSR)', 'Vite', 'Tailwind CSS', 'TanStack Query', 'i18next, FR/EN/AR avec RTL'],
      },
      { name: 'Bases de données', items: ['PostgreSQL', 'pgvector', 'Prisma', 'Drizzle', 'SQLite', 'MongoDB'] },
      {
        name: 'Outils et DevOps',
        items: ['Docker', 'CI/CD GitHub Actions', 'pytest', 'Vitest', 'Playwright avec axe', 'Git', 'Render', 'Neon', 'pandas', 'Clay'],
      },
    ],
  },
  education: {
    title: 'Formation et certifications',
    items: [
      { name: 'Diplôme d’ingénieur en informatique', org: 'ISSAT Sousse', date: '2024' },
      { name: 'Parcours AI Engineer et AI Agent Engineer, tous les examens requis réussis', org: '365 Data Science', date: '2026' },
      { name: 'Certified Cybersecurity Educator Professional (CCEP)', org: 'Red Team Leaders', date: 'oct. 2026' },
      {
        name: 'Official Practice Question Set : AWS Certified Generative AI Developer – Professional (AIP-C01)',
        org: 'AWS',
        date: 'oct. 2026',
      },
    ],
  },
  contact: {
    title: 'Contact',
    text: 'Si vous recrutez en IA ou en ingénierie logicielle, ou si vous voulez parler d’un projet, l’e-mail est le moyen le plus rapide de me joindre. Je réponds en français, en anglais ou en arabe.',
    copy: 'Copier l’e-mail',
    copied: 'E-mail copié',
    write: 'M’écrire',
    phone: 'Téléphone',
    cvTitle: 'CV',
    cvEn: 'Download CV (English)',
    cvFr: 'Télécharger CV (Français)',
  },
  footer: {
    built: 'Conçu et développé par Mohamed Amir Ammar avec React, TypeScript et Vite.',
    top: 'Retour en haut',
  },
}

export default fr
