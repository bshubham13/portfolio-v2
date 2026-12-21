export const profile = {
  name: "Shubham Bhosale",
  firstName: "Shubham",
  lastName: "Bhosale",
  monogram: "SB",
  title: "Java Backend Engineer",
  location: "Pune, India",
  coordinates: "18.5204° N · 73.8567° E",
  identity:
    "I build secure backend systems — from legacy Spring applications to modern Spring Boot products.",
  availability: "Open to product-based backend roles",
  email: "bshubham1122@gmail.com",
  github: "https://github.com/bshubham13",
  githubLabel: "github.com/bshubham13",
  linkedin: "https://www.linkedin.com/in/shubham-bhosale-java",
  linkedinLabel: "linkedin.com/in/shubham-bhosale-java",
  resume: "./Shubham-Bhosale-Resume.pdf",
} as const;

export const navItems = [
  { label: "System", href: "#system" },
  { label: "Journey", href: "#journey" },
  { label: "Work", href: "#work" },
  { label: "Craft", href: "#craft" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const journeyStages = [
  {
    id: "edge",
    index: "00",
    node: "API",
    title: "The request arrives",
    kicker: "Edge · validation",
    body: "A client posts a transaction. The API validates the payload shape, rejects malformed amounts and types, and only then lets the request travel inward. Nothing reaches the domain until the input is proven clean.",
    lines: [
      { key: "POST", value: "/api/transactions" },
      { key: "check", value: "validation · strict" },
      { key: "body", value: "amount, type, account" },
    ],
    tags: ["REST", "input validation", "typed payload"],
  },
  {
    id: "service",
    index: "01",
    node: "Service",
    title: "Rules, enforced",
    kicker: "Service · domain",
    body: "Spring services decide what the request actually means. Amounts are parsed into integer paise. Classification is explicit — EXPENSE, INCOME, TRANSFER or LOAN_RECEIVED — never inferred from a minus sign.",
    lines: [
      { key: "amount", value: "24900 → long paise" },
      { key: "type", value: "EXPENSE" },
      { key: "rule", value: "transfers ≠ income" },
    ],
    tags: ["Spring Boot", "business logic", "integer paise"],
  },
  {
    id: "data",
    index: "02",
    node: "MySQL",
    title: "The write is atomic",
    kicker: "Data · persistence",
    body: "The transaction is written through Flyway-managed schema versions. Either every side of the movement is recorded, or none of it is. The ledger stays consistent even when the request fails.",
    lines: [
      { key: "store", value: "MySQL 8" },
      { key: "schema", value: "Flyway · versioned" },
      { key: "commit", value: "atomic" },
    ],
    tags: ["MySQL", "Flyway", "transactions"],
  },
  {
    id: "ledger",
    index: "03",
    node: "Ledger",
    title: "The numbers reconcile",
    kicker: "Analytics · response",
    body: "Transfers between accounts and loans received are excluded from income and expense totals. One reconciled ledger powers budgets, analytics and every client — and the response returns with the balance still exact.",
    lines: [
      { key: "exclude", value: "TRANSFER · LOAN_RECEIVED" },
      { key: "return", value: "200 · reconciled" },
      { key: "drift", value: "0" },
    ],
    tags: ["analytics", "budgets", "backup / restore"],
  },
] as const;

export const aboutParagraphs = [
  "I work on production backend systems — the kind with real users, real data, and no room for guesswork.",
  "My path started in legacy Spring applications held together with XML. Carrying that code into modern Spring Boot, without changing the behaviour people depend on, is the part of the job I care about most.",
  "Lately, much of my work is security remediation: reading dependency reports, tracing vulnerable paths, tightening authentication design, and validating input before it ever reaches the domain.",
  "I don't chase architecture for its own sake. I like services that are secure, maintainable, and predictable when traffic arrives — systems where you can see the request, follow it, and trust the result.",
] as const;

export const principles = [
  "Security is a default, not a sprint.",
  "Understand the behaviour before changing it.",
  "Read the error, then read the code.",
] as const;

export const project = {
  name: "PaisaSync",
  kicker: "Personal finance, reconciled",
  tagline: "Money, stored in exact paise.",
  description:
    "PaisaSync is a personal finance app built around a single rule: money is never a floating-point number. Every rupee is stored as integer paise. Every transaction is classified as an expense, income, transfer, or loan. The result is a ledger that reconciles cleanly across a Spring Boot API, a React web app, and a native Android client.",
  features: [
    {
      title: "Integer paise, always",
      body: "Every amount is stored and calculated as integer paise. No floating-point drift, no rounding surprises.",
      icon: "coins",
    },
    {
      title: "Four-way classification",
      body: "Expenses, income, transfers, and loans stay distinct across reports, budgets, and analytics.",
      icon: "shapes",
    },
    {
      title: "Budgets & analytics",
      body: "Budget tracking and category analytics built on the same reconciled ledger, not a separate calculation.",
      icon: "chart",
    },
    {
      title: "Export & restore",
      body: "CSV and JSON export, full backup and restore, and bank CSV import with duplicate protection.",
      icon: "database",
    },
    {
      title: "132 Android tests",
      body: "A 132-test native Android suite guards the client flows that touch money.",
      icon: "shield",
    },
    {
      title: "Spring Boot core",
      body: "Java 21, Spring Boot 3.4.5, MySQL 8, and Flyway migrations behind a typed API.",
      icon: "server",
    },
  ],
  stack: [
    "Java 21",
    "Spring Boot 3.4.5",
    "MySQL 8",
    "Flyway",
    "React 19",
    "TypeScript",
    "Android (Java)",
  ],
  stats: [
    { value: 132, label: "Android tests", note: "money-touching flows" },
    { value: 4, label: "Transaction types", note: "expense · income · transfer · loan" },
    { value: 0, label: "Floating-point rupees", note: "integer paise only" },
    { value: 3, label: "Product surfaces", note: "API · web · Android" },
  ],
} as const;

export const skillGroups = [
  {
    title: "Languages",
    caption: "The daily vocabulary",
    icon: "code",
    span: "lg:col-span-2",
    skills: ["Java", "TypeScript", "SQL"],
  },
  {
    title: "Backend",
    caption: "Where the work lives",
    icon: "server",
    span: "lg:col-span-2",
    skills: ["Spring Boot", "Spring", "REST APIs", "Flyway"],
  },
  {
    title: "Data & Interface",
    caption: "Persistence to product",
    icon: "database",
    span: "lg:col-span-2",
    skills: ["MySQL", "React"],
  },
  {
    title: "Security",
    caption: "Designed in, not bolted on",
    icon: "shield",
    span: "lg:col-span-3",
    skills: [
      "SCA & dependency remediation",
      "Authentication design",
      "Input validation",
    ],
  },
  {
    title: "Tooling",
    caption: "The supporting cast",
    icon: "wrench",
    span: "lg:col-span-3",
    skills: ["Git", "GitHub", "Docker basics", "Maven"],
  },
] as const;

export const marqueeTech = [
  "Java",
  "Spring Boot",
  "Spring",
  "REST APIs",
  "MySQL",
  "Flyway",
  "React",
  "TypeScript",
  "Maven",
  "Git",
  "Docker",
  "Security",
] as const;

export const experience = {
  role: "Software Engineer",
  focus: "Java Backend",
  context: "Enterprise production systems",
  bullets: [
    "Build and enhance backend services and business logic on large retirement-domain production systems.",
    "Own security remediation epics: dependency and SCA findings, authentication design, and input validation across service boundaries.",
    "Modernize legacy Spring and XML configuration toward Spring Boot conventions while protecting existing production behaviour.",
    "Debug and improve code in mature codebases where reliability matters more than novelty.",
  ],
  track: ["SCA report", "Assess exposure", "Patch safely", "Verify behaviour"],
  environment: [
    "Java",
    "Spring",
    "Spring Boot",
    "MySQL",
    "Maven",
    "Git",
    "Docker basics",
  ],
} as const;

export const ledgerTypes = [
  { title: "Expense", index: "01", note: "Money that leaves." },
  { title: "Income", index: "02", note: "Money that arrives." },
  { title: "Transfer", index: "03", note: "Money that moves." },
  { title: "Loan", index: "04", note: "Money that returns." },
] as const;