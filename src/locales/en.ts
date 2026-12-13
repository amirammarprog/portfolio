const en = {
  meta: {
    title: 'Mohamed Amir Ammar | AI Engineer and Software Engineer',
    description:
      'Software engineer in Sousse, Tunisia. I build business software in TypeScript and open-source LLM agents in Python: LangGraph, hybrid RAG on pgvector, MCP tools and evaluations in CI.',
  },
  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
    language: 'Language',
    switchLang: 'Lire en français',
    newTab: '(opens in a new tab)',
    home: 'Mohamed Amir Ammar, back to top',
  },
  nav: {
    home: 'Home',
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    contact: 'Contact',
  },
  hero: {
    role: 'AI Engineer | Software Engineer',
    location: 'Sousse, Tunisia',
    headline: 'I build business software, and LLM agents that answer from evidence.',
    intro:
      'At SMCP I design and ship the sales CRM and a B2B store end to end, from PostgreSQL schemas and NestJS APIs to React screens and Docker deploys. On my own time I build open-source AI agents in Python with LangGraph, hybrid RAG on pgvector and MCP tools, and I measure them with evaluation suites that run in CI.',
    contact: 'Get in touch',
    cv: 'Download CV',
  },
  trace: {
    title: 'Agent trace',
    caption: 'Example run on the demo data from each repository',
    replay: 'Replay',
    tabs: {
      support: 'Support agent',
      quote: 'Quote Copilot',
    },
    support: [
      { node: 'input', text: 'chnowa el prix mta3 Tessio ANC 700?', note: 'Tunisian Arabic, written in Arabizi' },
      { node: 'guardrails', text: 'No injection or abuse found' },
      { node: 'router', text: 'Simple turn, sent to the small model', note: 'gpt-oss-20b' },
      { node: 'tool', text: 'search_products("Tessio ANC 700")', note: 'over MCP, checked against shop permissions' },
      { node: 'verify', text: 'Price 389.000 TND found in the evidence' },
      { node: 'answer', text: 'Tessio ANC 700 b 389.000 TND, w mawjoud fel stock.', note: 'reply in the customer’s language' },
    ],
    quote: [
      { node: 'email', text: 'Could you quote 4 pcs of HDPE plate, 500 x 300 x 10 mm?' },
      { node: 'extract', text: 'HDPE, plate, 500 x 300 x 10 mm, qty 4', note: 'OpenAI structured output into a Pydantic schema' },
      { node: 'retrieve', text: 'Datasheet and past quotes for this customer', note: 'Pinecone' },
      { node: 'tools', text: 'get_material, search_stock', note: 'offcut stock checked first' },
      { node: 'price', text: 'price_cut computes weight and price', note: 'plain code over MCP, the LLM never sets a price' },
      { node: 'review', text: 'Draft waiting for human approval', note: 'LangGraph interrupt' },
    ],
  },
  about: {
    title: 'About',
    statement:
      'I studied computer science at ISSAT Sousse and graduated as an engineer in 2024. Since then most of my work has been software that a company runs every day: a CRM, a store, a data pipeline. The AI work grew out of the same habits. An agent is only useful if it is tested, permission-checked and honest about what it does not know.',
    approachTitle: 'How I work',
    approach: [
      'I like owning a system from the schema to the deploy, so the business rules live in one place and the tests cover the paths people use.',
      'With LLMs I keep the model on language and judgement. Prices, stock and permissions come from code and the database, and every answer has to point to its source.',
      'My agents ship with evaluation sets, held-out test questions and traces, so I can see what a change did to the scores before I say it works.',
    ],
    facts: {
      based: 'Based in',
      basedValue: 'Sousse, Tunisia',
      degree: 'Degree',
      degreeValue: 'Engineering Degree in Computer Science, ISSAT Sousse, 2024',
      languages: 'Languages',
      languagesValue: 'Arabic (native), French, English',
    },
  },
  experience: {
    title: 'Experience',
    jobs: [
      {
        company: 'SMCP',
        place: 'Tunisia',
        role: 'Full-Stack Developer & Data Engineer',
        period: 'May 2026 – Present',
        summary:
          'SMCP sells and cuts plastic and metal materials. I build its internal and customer-facing software end to end.',
        items: [
          {
            name: 'SMCP CRM',
            text: 'Sales CRM for leads, clients, the deal pipeline, field visits, PDF quotes, debt collection and dashboards. TypeScript monorepo with a NestJS API, a React app and a shared business-rules package.',
            stack: 'TypeScript, NestJS, React, PostgreSQL, Prisma, Docker',
          },
          {
            name: 'LiquiStock',
            text: 'Bilingual B2B store selling metal and plastic offcuts by the piece, with its back office, CI quality gates and a Docker pipeline to staging and production.',
            stack: 'React Router 7, Drizzle, PostgreSQL, Playwright, Docker, AWS',
          },
          {
            name: 'B2B prospect database',
            text: 'Python and SQL ETL pipeline that turned 3,847 raw contacts into 822 qualified B2B companies: deduplicated, merged, cleaned, enriched with Clay and mapped to product lines in the CRM.',
            stack: 'Python, SQL, Clay',
          },
        ],
      },
      {
        company: 'SIGA',
        place: 'Tunis, Tunisia',
        role: 'Final-Year Engineering Intern',
        period: 'Mar 2024 – Aug 2024',
        summary: '',
        items: [
          {
            name: 'Tender management',
            text: 'Web application for managing tenders, built with the MERN stack (MongoDB, Express.js, React, Node.js).',
            stack: 'MongoDB, Express.js, React, Node.js',
          },
          {
            name: 'Offer ranking',
            text: 'Integrated a CNN model that classifies and ranks tender offers automatically, which sped up bid evaluation.',
            stack: 'TensorFlow',
          },
        ],
      },
    ],
  },
  projects: {
    title: 'Projects',
    labels: {
      problem: 'Problem',
      how: 'How it works',
      results: 'Results',
      stack: 'Stack',
      repo: 'View on GitHub',
      privateRepo: 'Company project, the code is private',
      period: 'Period',
    },
    support: {
      name: 'Multilingual AI Support Agent',
      period: 'Nov 2026 – Dec 2026',
      kind: 'Open source',
      lead: 'A customer-support agent for e-commerce shops. It answers in Arabic, Tunisian Arabic (Arabizi included), French and English, by text or voice, using only the shop’s own documents and its live order and stock data.',
      problem:
        'Customers of Tunisian shops write in Arabic, Tunisian Arabic, French or English, and Tunisian Arabic often arrives in Latin letters (Arabizi). A support bot that guesses prices or stock does more harm than none, so the agent has to stay inside the shop’s data and hand the customer to a person when it cannot find the answer.',
      how: [
        'LangGraph agent with input guardrails, a router that sends simple turns to a small model and harder ones to a larger one, a planner, permission-checked tools, and an output check that rejects any number missing from the evidence.',
        'Hybrid RAG on PostgreSQL and pgvector: full-text and vector search, multilingual reranking, citations, and a confidence threshold below which it says it does not know.',
        'Seven tools (products, stock, orders, knowledge base, tickets, hand-off) served over MCP. Authorization happens in the backend, with row-level security per shop. A new shop’s catalogue loads from one JSON file.',
        'React admin console and a 9 KB (gzipped) embeddable chat widget with voice. Langfuse tracing with personal data redacted.',
      ],
      evalIntro:
        'Evaluated on 233 questions in 5 language variants, scored by an LLM judge. The figures below come from the 62-question held-out test set, as a mean of 3 runs.',
      passLabel: 'Held-out pass rate',
      before: 'Before',
      after: 'After',
      metrics: [
        { value: '92.5%', label: 'Language consistency' },
        { value: '96.6%', label: 'Correct tool choice' },
        { value: '100%', label: 'Injection and abuse cases handled' },
      ],
      ops: [
        { value: '431', label: 'Backend tests, plus an offline evaluation, in GitHub Actions' },
        { value: '3.2 s', label: 'Average latency on free Groq models (gpt-oss-20b and gpt-oss-120b)' },
        { value: '~$0.003', label: 'Per conversation, at list prices' },
      ],
      stack: 'Python, FastAPI, LangGraph, PostgreSQL, pgvector, SQLAlchemy, MCP, React, TypeScript, Docker, GitHub Actions, Langfuse, Groq',
      shots: {
        desktop: 'Customer chat in the demo store: a French question about phone stock answered with product cards, after an Arabic exchange',
        mobile: 'The embeddable chat widget on a phone, answering in French',
      },
    },
    quote: {
      name: 'Quote Copilot',
      period: '2026',
      kind: 'Open source',
      lead: 'An agent that reads an industrial customer’s quote request email and prepares a priced draft quote. A person reviews and approves it before anything is sent.',
      problem:
        'Distributors of cut-to-size plastics and metals receive a steady stream of short, messy quote requests. Each one needs the same steps: read the specs, find the material, check whether an offcut fits, compute weight and price, then write a reply.',
      rule: 'The LLM never computes prices. It only extracts fields into a Pydantic schema. Weights and prices come from the price_cut MCP tool, so every number on a quote is deterministic and covered by tests.',
      how: [
        'LangGraph workflow with a human-in-the-loop interrupt before sending, and customer memory, so a request like “same as last time but 20 mm thick” resolves.',
        'Pinecone retrieval over material datasheets and past quotes.',
        'Evaluations in CI on every pull request: field accuracy, price error, tool-call correctness, cost per request and latency.',
      ],
      flowLabel: 'Graph of the agent',
      stack: 'Python, LangGraph, OpenAI API, MCP, Pinecone, PostgreSQL, Streamlit',
    },
    crm: {
      name: 'SMCP CRM',
      period: '',
      kind: 'At SMCP',
      lead: 'The sales management platform SMCP’s team works in every day, designed and built end to end.',
      problem:
        'The sales team needed leads, clients, deals, field visits, quotes and debt collection in one system, in French, English and Arabic, with each person seeing only the data their role allows.',
      how: [
        'TypeScript monorepo: NestJS API, React app and a shared package for business rules, so the API and the screens agree on them.',
        'Role-based access and data visibility enforced on the server. Socket.IO for real-time updates, Excel and PDF exports, FR/EN/AR interface with right-to-left support.',
        'Weight and price calculator covering 50 material grades and 7 shapes.',
        'Each sales rep sends email from their own mailbox, with credentials encrypted using AES-256-GCM. CI/CD runs the migrations and deploys on every push.',
      ],
      flow: ['Lead', 'Client', 'Deal', 'Field visit', 'PDF quote', 'Collection'],
      flowLabel: 'What the CRM follows, from first contact to payment',
      stack: 'TypeScript, NestJS, React, PostgreSQL, Prisma, Docker',
    },
    liqui: {
      name: 'LiquiStock',
      period: '',
      kind: 'At SMCP',
      lead: 'A bilingual (FR/EN) B2B store that sells metal and plastic offcuts by the piece.',
      problem:
        'Each offcut is a single piece with its own dimensions, so the store has to show exact sizes, help buyers check that a piece fits, and stop two buyers from taking the same one.',
      how: [
        'Catalogue of more than 5,000 pieces with filters, a sizing helper and a 15-minute stock reservation.',
        'Back office with bulk pricing, CSV export, Code128 labels and supplier leads. Argon2 session auth and order tracking by email.',
        'CI quality gates (type checks, Vitest, Playwright with axe) and a Docker pipeline to staging and production, with smoke tests and automatic rollback.',
      ],
      requestsLabel: 'JavaScript requests per page',
      requestsBefore: 'Before',
      requestsAfter: 'After',
      catalogueValue: '5,000+',
      catalogue: 'pieces in the catalogue',
      reservation: 'stock reservation per buyer',
      stack: 'React Router 7, Drizzle, PostgreSQL, Playwright, Docker, AWS',
    },
  },
  skills: {
    title: 'Skills',
    groups: [
      { name: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL'] },
      {
        name: 'AI and LLM engineering',
        items: [
          'LangGraph',
          'LangChain',
          'OpenAI API, structured outputs',
          'RAG: pgvector hybrid search, reranking',
          'Pinecone',
          'MCP',
          'Tool calling',
          'Guardrails',
          'LLM evaluation',
          'Langfuse',
          'TensorFlow',
        ],
      },
      {
        name: 'Backend',
        items: ['FastAPI', 'Node.js', 'NestJS', 'Express', 'REST APIs', 'Pydantic', 'SQLAlchemy', 'Socket.IO', 'JWT auth', 'RBAC'],
      },
      {
        name: 'Frontend',
        items: ['React', 'React Router 7 (SSR)', 'Vite', 'Tailwind CSS', 'TanStack Query', 'i18next, FR/EN/AR with RTL'],
      },
      { name: 'Databases', items: ['PostgreSQL', 'pgvector', 'Prisma', 'Drizzle', 'SQLite', 'MongoDB'] },
      {
        name: 'Tools and DevOps',
        items: ['Docker', 'GitHub Actions CI/CD', 'pytest', 'Vitest', 'Playwright with axe', 'Git', 'Render', 'Neon', 'pandas', 'Clay'],
      },
    ],
  },
  education: {
    title: 'Education and certifications',
    items: [
      { name: 'Engineering Degree in Computer Science', org: 'ISSAT Sousse', date: '2024' },
      { name: 'AI Engineer and AI Agent Engineer tracks, all required exams passed', org: '365 Data Science', date: '2026' },
      { name: 'Certified Cybersecurity Educator Professional (CCEP)', org: 'Red Team Leaders', date: 'Oct 2026' },
      {
        name: 'Official Practice Question Set: AWS Certified Generative AI Developer – Professional (AIP-C01)',
        org: 'AWS',
        date: 'Oct 2026',
      },
    ],
  },
  contact: {
    title: 'Contact',
    text: 'If you are hiring for AI or software engineering, or want to talk about a project, email is the fastest way to reach me. I reply in English, French or Arabic.',
    copy: 'Copy email',
    copied: 'Email copied',
    write: 'Write to me',
    phone: 'Phone',
    cvTitle: 'CV',
    cvEn: 'Download CV (English)',
    cvFr: 'Télécharger CV (Français)',
  },
  footer: {
    built: 'Designed and built by Mohamed Amir Ammar with React, TypeScript and Vite.',
    top: 'Back to top',
  },
}

export default en
export type Messages = typeof en
