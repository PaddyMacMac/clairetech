export const websitePlans = [
  {
    id: "essentials",
    icon: "web",
    tag: "STARTER",
    title: "Website Essentials",
    audience:
      "A managed website with up to five pages for tradespeople, clubs and independent businesses.",
    price: "£29",
    period: "per month",
    items: [
      "Up to 5 custom-designed pages",
      "Hosting, SSL and secure backups",
      "Domain and one business email",
      "Mobile-friendly design",
      "Contact form",
      "SEO",
      "Security updates and email support",
    ],
    cta: "Choose Essentials",
  },
  {
    id: "business",
    icon: "briefcase",
    tag: "GROWING BUSINESS",
    badge: "Most popular",
    title: "Website Business",
    audience:
      "A managed website with up to 15 pages, monthly content changes and priority support.",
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
      "AI assistant that searches your published pages",
      "Enquiries summarised and emailed to you",
      "Monthly report on what visitors ask",
      "Answers drawn from your published content",
    ],
    cta: "Choose AI Website",
  },
];

export const fixedPriceWebsitePackages = [
  {
    id: "static-self-hosted",
    icon: "archive",
    tag: "SELF-HOSTED",
    title: "Simple five-page website (self-hosted)",
    audience: "A five-page website delivered as files for you to host.",
    price: "£149",
    period: "one-off",
    items: ["Five pages", "Website files handed over to you", "You arrange your own hosting"],
    cta: "Choose self-hosted",
  },
  {
    id: "static-hosted",
    icon: "web",
    tag: "HOSTED",
    title: "Simple five-page website (hosted)",
    audience: "A five-page website with the first year of hosting included.",
    price: "£199",
    period: "including one year of hosting",
    items: [
      "Five pages",
      "One year of hosting",
      "Post-launch changes and business email are excluded",
    ],
    cta: "Choose hosted",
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
      "Contact form",
      "SEO",
      "One year of hosting",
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
    title: "AI Pilot",
    audience:
      "Test an AI document search assistant on your own material before commissioning a full build.",
    price: APPLICATION_QUOTE,
    items: [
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
      "Browser-based customer portals, dashboards and workflow tools, with optional AI features.",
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
      "Custom Java desktop software for processing data, creating reports and automating repeatable tasks.",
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
      ["download", "Install & hand over"],
    ],
    cta: "Discuss a desktop application",
  },
];

export const consultancyTopics = [
  [
    "web",
    "Plan your AI website",
    "Plan the pages and content, then choose AI tools to build your website.",
  ],
  [
    "cloud",
    "Set up hosting and go live",
    "Set up your domain, business email, SSL and backups. Deploy on Azure, AWS or cPanel.",
  ],
  [
    "code",
    "Build web applications with AI tools",
    "Build with GitHub Copilot, Claude Code, Cursor or Codex and have a developer review the code.",
  ],
  [
    "ai",
    "Add AI to your product",
    "Add AI document search, private models or MCP integrations to tools your team already uses.",
  ],
  [
    "validate",
    "Review and fix what AI built",
    "Review AI-generated code for security, accessibility and performance before launch.",
  ],
  [
    "support",
    "Get unstuck",
    "Debug an error, compare tools or plan how to finish an existing project.",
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
    icon: "videoCall",
    text: "We meet online, share screens and make progress on your project.",
    highlight: true,
  },
  {
    label: "Leave with a plan",
    icon: "plan",
    text: "You receive brief notes and next steps. Book more hours only if you need them.",
  },
];
