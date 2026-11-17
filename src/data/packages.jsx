const planTerms = "Terms, notice period and any extras are confirmed in writing before you start.";
const websiteBuildSteps = [
  ["web", "Agree the content"],
  ["code", "Build & review"],
  ["cloud", "Launch & host"],
];

export const websitePlans = [
  {
    id: "essentials",
    icon: "web",
    tag: "STARTER",
    title: "Website Essentials",
    audience: "A professional, fully managed website for trades, clubs and small businesses.",
    price: "£29",
    period: "per month",
    items: [
      "Up to 5 custom-designed pages",
      "Hosting, SSL and secure backups",
      "Domain and one business email",
      "Mobile-friendly design",
      "Contact Us Form",
      "SEO",
      "Security updates and email support",
    ],
    terms: [planTerms],
    steps: websiteBuildSteps,
    cta: "Choose Essentials",
  },
  {
    id: "business",
    icon: "briefcase",
    tag: "GROWING BUSINESS",
    badge: "Most popular",
    title: "Website Business",
    audience: "For businesses that want more pages, enquiry forms and regular updates.",
    price: "£59",
    period: "per month",
    items: [
      "Everything in Essentials",
      "Up to 15 pages",
      "Three business mailboxes",
      "Monthly content changes included",
      "Uptime monitoring and monthly report",
      "Analytics set-up and priority support",
    ],
    terms: [planTerms],
    steps: websiteBuildSteps,
    cta: "Choose Business",
    featured: true,
  },
  {
    id: "ai-website",
    icon: "ai",
    tag: "AI-POWERED",
    title: "AI Website",
    audience:
      "A Business website with an AI assistant that answers visitors from your own content.",
    price: "£99",
    period: "per month",
    items: [
      "Everything in Business",
      "AI assistant trained on your own pages",
      "Enquiries summarised and emailed to you",
      "Monthly report on what visitors ask",
      "Answers always based on your content",
    ],
    terms: [planTerms + " Fair-use limits apply to assistant conversations."],
    steps: [
      ["documents", "Prepare your content"],
      ["ai", "Add the assistant"],
      ["validate", "Test & launch"],
    ],
    cta: "Choose AI Website",
  },
];

export const fixedPriceWebsitePackages = [
  {
    id: "static-self-hosted",
    icon: "code",
    tag: "STATIC · SELF-HOSTED",
    title: "Self-hosted static website",
    audience: "A five-page website delivered as files for you to host.",
    price: "£149",
    period: "one-off",
    items: [
      "Five static pages",
      "Website files handed over to you",
      "You arrange your own hosting",
    ],
    steps: [
      ["documents", "Agree the content"],
      ["code", "Build & review"],
      ["check", "Hand over the files"],
    ],
    cta: "Choose self-hosted static",
  },
  {
    id: "static-hosted",
    icon: "web",
    tag: "STATIC · HOSTED",
    title: "Hosted static website",
    audience: "A five-page website with the first year of hosting included.",
    price: "£199",
    period: "including one year of hosting",
    items: [
      "Five static pages",
      "One year of hosting",
      "Post-launch changes and business email are excluded",
    ],
    steps: websiteBuildSteps,
    cta: "Choose hosted static",
    featured: true,
  },
  {
    id: "wordpress-hosted",
    icon: "wordpress",
    tag: "WORDPRESS · HOSTED",
    title: "Hosted WordPress website",
    audience: "A WordPress site you can edit yourself, with hosting included for the first year.",
    price: "£249",
    period: "including one year of hosting",
    items: [
      "WordPress website setup",
      "Edit your content in WordPress",
      "Contact Us Form",
      "SEO",
      "One year of hosting",
    ],
    steps: [
      ["documents", "Agree the content"],
      ["wordpress", "Set up WordPress"],
      ["cloud", "Launch & host"],
    ],
    cta: "Choose hosted WordPress",
  },
];

export const APPLICATION_QUOTE = "Quoted after scoping";

export const applicationPackages = [
  {
    id: "pilot",
    icon: "ai",
    tag: "AI ASSISTANT",
    badge: "Best place to start",
    title: "AI Pilot",
    audience:
      "A working AI assistant on your own documents, so you see the result before committing.",
    price: APPLICATION_QUOTE,
    items: [
      "Free 30-minute scoping call",
      "Assistant built on up to 50 of your documents",
      "Every answer shows its source",
      "Private, locally hosted option",
      "Delivered in about two weeks",
      "Fee credited against a full build",
    ],
    terms: [
      "Suited to documents you are able to share. Hosting costs for a full build are agreed before you commit.",
    ],
    steps: [
      ["documents", "Choose your documents"],
      ["ai", "Build the assistant"],
      ["validate", "Test with real questions"],
    ],
    cta: "Choose the AI Pilot",
    featured: true,
  },
  {
    id: "web-app",
    icon: "webapp",
    tag: "WEB APPLICATION",
    title: "Web application",
    audience:
      "Portals, dashboards and workflow tools that run in the browser, with AI built in where it helps.",
    price: APPLICATION_QUOTE,
    items: [
      "Java, Spring Boot and React",
      "Logins and role-based access",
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
  {
    id: "desktop-app",
    icon: "desktop",
    tag: "DESKTOP APPLICATION",
    title: "Desktop application",
    audience:
      "Purpose-built Java tools for data processing, reporting and repeatable business tasks.",
    price: APPLICATION_QUOTE,
    items: [
      "Interface tailored to your process",
      "CSV imports, validation and checked exports",
      "Reports and database connections",
      "Testing and installation guidance",
      "Documentation and handover",
    ],
    terms: [
      "Supported operating systems, data formats and update requirements are agreed before development. The price is confirmed in a written quote.",
    ],
    steps: [
      ["people", "Define the task"],
      ["code", "Build & validate"],
      ["check", "Install & hand over"],
    ],
    cta: "Discuss a desktop application",
  },
];

export const consultancyTopics = [
  [
    "web",
    "Plan your AI website",
    "Define pages, content and goals, then choose the right tools to build it quickly.",
  ],
  [
    "cloud",
    "Set up hosting and go live",
    "Domains, email, SSL, Azure, AWS or cPanel, deployment and backups, explained step by step.",
  ],
  [
    "code",
    "Build web applications with AI tools",
    "Use Copilot, Claude Code, Cursor or Codex effectively, with a developer reviewing the result.",
  ],
  [
    "ai",
    "Add AI to your product",
    "Document search (RAG), private models, MCP integrations and AI assistants for your own data.",
  ],
  [
    "validate",
    "Review and fix what AI built",
    "Security, accessibility, performance and tidy-up before real customers arrive.",
  ],
  [
    "support",
    "Get unstuck",
    "Bring an error, a decision or a half-finished project and leave with a clear next step.",
  ],
];

export const consultancySteps = [
  {
    label: "Book",
    icon: "mail",
    text: "Send a short enquiry describing what you want to build or fix.",
  },
  {
    label: "Work together",
    icon: "ai",
    text: "We meet online, share screens and make progress on your project.",
    highlight: true,
  },
  {
    label: "Leave with a plan",
    icon: "plan",
    text: "You receive brief notes and next steps. Book more hours only if you need them.",
  },
];
