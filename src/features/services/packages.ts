export const websitePlans = [
  {
    id: "essentials",
    icon: "web",
    tag: "STARTER",
    title: "Website Essentials",
    audience:
      "A managed five-page website for sole traders, clubs, community groups and independent businesses.",
    price: "£29",
    period: "per month",
    comparison: "Up to 5 pages · 1 email · email support",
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
    audience:
      "A managed website of up to 15 pages for businesses, charities and associations that keep their content fresh.",
    price: "£59",
    period: "per month",
    comparison: "Up to 15 pages · 3 emails · priority support",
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
    audience:
      "Our Business plan plus an AI assistant that answers visitors’ questions from your own content, around the clock.",
    price: "£99",
    period: "per month",
    comparison: "Up to 15 pages · 3 emails · priority support · AI assistant",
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
    audience: "A professionally built five-page website, delivered as files for you to host.",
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
    audience: "A five-page website that we launch and host for you, with the first year included.",
    price: "£199",
    period: "including one year of hosting",
    items: [
      "Five custom-designed pages",
      "Contact form and one email account",
      "Essential on-page SEO",
      "Ongoing site management, post-launch changes and additional email accounts are excluded",
    ],
    cta: "Choose hosted",
    featured: true,
  },
  {
    id: "wordpress-hosted",
    icon: "wordpress",
    tag: "WORDPRESS · HOSTED",
    title: "Hosted WordPress website",
    audience: "A WordPress site that your team can edit, with hosting included for the first year.",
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
    icon: "validate",
    tag: "BUILT SOMETHING WITH AI?",
    title: "AI-built app review",
    text: "An experienced engineer checks AI-generated code for security, dependencies, accessibility and performance, then sends a written report with prioritised fixes before customers rely on it.",
    action: "Ask about a review",
  },
  {
    id: "modernise",
    icon: "support",
    tag: "ALREADY HAVE A SYSTEM?",
    title: "Modernisation and support",
    text: "We test what your system does today, upgrade it in careful stages and deploy it securely to Azure or AWS. Monthly support is available, quoted after a short review.",
    action: "Ask about modernising",
  },
  {
    id: "private-ai",
    icon: "shield",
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
    "Workflow automation",
    "Connect forms, email and the tools you already use so routine work is drafted, summarised and filed for approval.",
  ],
  [
    "documents",
    "Assistants on your documents",
    "Plan and test AI search across your policies, guidance and knowledge base, with supporting sources where available.",
  ],
  [
    "ai",
    "AI strategy and staff policy",
    "Identify where AI pays off for your organisation and agree safe, practical rules for staff and data.",
  ],
  [
    "validate",
    "Review AI-built software",
    "Check AI-generated code for security, accessibility and performance before it reaches your customers.",
  ],
  [
    "code",
    "Build with AI coding tools",
    "Use GitHub Copilot, Claude Code, Cursor or Codex effectively, with an experienced engineer guiding the design and reviewing the code.",
  ],
  [
    "cloud",
    "Hosting and go-live",
    "Set up your domain, business email, SSL and backups, then deploy on Azure, AWS or cPanel.",
  ],
] as const;

// What happens in an hourly session, shown as a workflow card on the AI & Automation page.
export const sessionSteps = [
  {
    icon: "mail",
    label: "Book",
    text: "Send a short enquiry describing what you want to build, fix or understand.",
  },
  {
    icon: "videoCall",
    label: "Work together",
    text: "We meet online, share screens and make real progress on your project.",
  },
  {
    icon: "documents",
    label: "Leave with a plan",
    text: "You receive brief notes and clear next steps. Book more hours only if you need them.",
  },
] as const;

export const readinessDeliverables = [
  ["flow", "Preparation based on the workflows and tools you outline on the intro call"],
  ["ai", "Three practical uses of AI for your organisation, ranked by effort and payoff"],
  ["shield", "The risks to manage, including UK GDPR and customer or supporter data"],
  ["documents", "A one-page AI usage policy for your staff"],
  ["calendar", "A written plan within three working days"],
] as const;
