export const websitePlans = [
  {
    id: "essentials",
    icon: "web",
    tag: "STARTER",
    title: "Website Essentials",
    audience: "For sole traders, clubs and teams that need a clear five-page site.",
    price: "£29",
    priceNote: "VAT included",
    period: "per month",
    items: [
      "Up to 5 custom-designed pages",
      "Hosting, SSL and secure backups",
      "Domain and one business email",
      "Mobile-friendly, accessible design",
      "Contact form and essential SEO",
      "Security updates and email support",
    ],
    cta: "Choose Essentials",
  },
  {
    id: "business",
    icon: "briefcase",
    tag: "GROWING ORGANISATIONS",
    badge: "Most popular",
    title: "Website Business",
    audience: "For organisations that update their services, news or campaigns regularly.",
    price: "£59",
    priceNote: "VAT included",
    period: "per month",
    items: [
      "Everything in Essentials",
      "Up to 15 pages",
      "Three business mailboxes",
      "Monthly content changes included",
      "Uptime monitoring and monthly report",
      "Priority support",
    ],
    cta: "Choose Business",
    featured: true,
  },
  {
    id: "ai-website",
    icon: "ai",
    tag: "AI-POWERED",
    title: "AI Website",
    audience: "For teams who want an assistant to answer visitors from their published content.",
    price: "£99",
    priceNote: "VAT included",
    period: "per month",
    items: [
      "Everything in Business",
      "AI assistant that answers from your published pages",
      "Enquiries summarised and emailed to you",
      "Monthly report on what visitors ask",
    ],
    cta: "Choose AI Website",
  },
] as const;

export const fixedPriceWebsitePackages = [
  {
    id: "static-self-hosted",
    icon: "archive",
    tag: "SELF-HOSTED",
    title: "Simple five-page website",
    audience: "A custom five-page site, delivered as files for you to host.",
    price: "£149",
    period: "one-off",
    items: [
      "Five custom-designed pages",
      "Mobile-friendly, accessible design",
      "Essential on-page SEO",
      "Website files handed over to you",
      "You arrange your own hosting",
    ],
    cta: "Choose self-hosted",
  },
  {
    id: "static-hosted",
    icon: "web",
    tag: "HOSTED",
    title: "Simple five-page website",
    audience: "A five-page site launched and hosted by us for the first year.",
    price: "£199",
    period: "including one year of hosting",
    items: [
      "Five custom-designed pages",
      "Contact form and one email account",
      "Essential on-page SEO",
    ],
    terms: ["Ongoing management, post-launch changes and extra email accounts are not included."],
    cta: "Choose hosted",
    featured: true,
  },
  {
    id: "wordpress-hosted",
    icon: "wordpress",
    tag: "WORDPRESS · HOSTED",
    title: "Hosted WordPress website",
    audience: "An editable WordPress site, hosted by us for the first year.",
    price: "£249",
    period: "including one year of hosting",
    items: [
      "WordPress website setup",
      "Edit your own content in WordPress",
      "Contact form and three email accounts",
      "Essential on-page SEO",
    ],
    prominentTerms: true,
    terms: [
      "Need an online store? WooCommerce setup or Shopify integration is available as a paid add-on, scoped to your needs.",
    ],
    cta: "Choose hosted WordPress",
  },
] as const;

export const APPLICATION_QUOTE = "Quoted after scoping";

// Lead software offers: one defined process, a document assistant, or a full application.
export const applicationPackages = [
  {
    id: "automation",
    icon: "automation",
    title: "Workflow automation",
    audience:
      "Take one repetitive process off your team, such as enquiries, quotes, forms or reports, with a person approving anything important.",
    price: APPLICATION_QUOTE,
    items: [
      "One clearly defined workflow automated",
      "AI drafts and summaries your team approves",
      "Connected to the tools you already use",
      "Tested on your real examples",
      "Handover and optional support plan",
    ],
    terms: [
      "Scope, hosting and any subscription costs are agreed in a written quote after a short review.",
    ],
    steps: [
      ["mail", "Pick a process"],
      ["automation", "Automate it"],
      ["validate", "Test & hand over"],
    ],
    cta: "Discuss automation",
  },
  {
    id: "pilot",
    icon: "ai",
    title: "AI Pilot",
    audience:
      "See an AI assistant answering questions from your own documents before you commit to a full build.",
    price: APPLICATION_QUOTE,
    items: [
      "Assistant built on up to 50 of your documents",
      "Answers can include supporting sources",
      "Private, locally hosted option",
      "Delivered in about two weeks",
      "Fee credited against a full build",
    ],
    terms: [
      "Suited to documents you are able to share. Hosting costs for a full build are agreed before you commit.",
    ],
    steps: [
      ["documents", "Choose documents"],
      ["ai", "Build the assistant"],
      ["validate", "Test with questions"],
    ],
    cta: "Choose the AI Pilot",
    featured: true,
    badge: "Popular starting point",
  },
  {
    id: "web-app",
    icon: "webapp",
    title: "Web application",
    audience:
      "Customer and member portals, dashboards and workflow tools that replace spreadsheets and email chains, with optional AI features.",
    price: APPLICATION_QUOTE,
    items: [
      "Java, Spring Boot and React",
      "Secure logins and role-based access",
      "Database and API integrations",
      "Hosted on Azure or AWS",
      "Automated testing and deployment",
      "Code and data owned by you",
    ],
    terms: [
      "The price depends on features, users and data, and is confirmed in a written quote after a free call.",
    ],
    steps: [
      ["people", "Agree the scope"],
      ["code", "Build & test"],
      ["cloud", "Launch & support"],
    ],
    cta: "Discuss a web application",
  },
] as const;

// More specialist software services, shown beneath the lead offers.
export const specialistServices = [
  {
    id: "ai-review",
    icon: "review",
    tag: "BUILT SOMETHING WITH AI?",
    title: "AI-built app review",
    text: "An experienced engineer checks AI-generated code for security, dependencies, accessibility and performance, then sends a written report with prioritised fixes before customers rely on it.",
    action: "Ask about a review",
  },
  {
    id: "modernise",
    icon: "maintenance",
    tag: "ALREADY HAVE A SYSTEM?",
    title: "Modernisation and support",
    text: "We test what your system does today, upgrade it in careful stages and deploy it securely to Azure or AWS. Monthly support is available, quoted after a short review.",
    action: "Ask about modernising",
  },
  {
    id: "private-ai",
    icon: "lock",
    tag: "DATA MUST STAY IN-HOUSE?",
    title: "Private AI and integrations",
    text: "Connect AI to your existing systems through APIs and MCP, or run a private model on infrastructure you control. Designed around UK GDPR and quoted after a short review.",
    action: "Ask about private AI",
  },
  {
    id: "desktop-app",
    icon: "desktop",
    tag: "DESKTOP SOFTWARE",
    title: "Desktop applications",
    text: "Dependable Java desktop tools that import and check CSV data, connect to databases and produce reports. Operating systems, formats and updates are agreed before development.",
    action: "Ask about desktop software",
  },
] as const;

export const consultancyTopics = [
  [
    "automation",
    "Automate routine work",
    "Draft, summarise or route enquiries and paperwork, with a person approving important actions.",
  ],
  [
    "documents",
    "Search your documents",
    "Plan and test an assistant across your policies and guidance, with sources staff can check.",
  ],
  [
    "ai",
    "Choose tools and set rules",
    "Identify useful AI opportunities, agree a staff policy and decide which data should stay private.",
  ],
] as const;

export const safeguards = [
  [
    "review",
    "People approve important actions",
    "AI drafts; your team decides what gets sent or changed.",
  ],
  ["documents", "Check the source", "Where possible, answers link to material staff can verify."],
  ["key", "Control sensitive data", "Private models can run on infrastructure you control."],
  [
    "shield",
    "Give staff clear rules",
    "Agree which tools to use, what not to share and who checks output.",
  ],
] as const;
