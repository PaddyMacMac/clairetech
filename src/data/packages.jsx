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
      "A managed website of up to 15 pages for SMEs, charities and associations that keep their content fresh.",
    price: "£59",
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
    audience:
      "Our Business plan plus an AI assistant that answers visitors’ questions from your own content, around the clock.",
    price: "£99",
    period: "per month",
    items: [
      "Everything in Business",
      "AI assistant that answers from your published pages",
      "Enquiries summarised and emailed to you",
      "Monthly report on what visitors ask",
      "Every answer drawn from your own content",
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
    audience: "A professionally built five-page website, delivered as files for you to host.",
    price: "£149",
    period: "one-off",
    items: [
      "Five custom-designed pages",
      "Mobile-friendly, accessible design",
      "Website files handed over to you",
      "You arrange your own hosting",
    ],
    cta: "Choose self-hosted",
  },
  {
    id: "static-hosted",
    icon: "web",
    tag: "HOSTED",
    title: "Simple five-page website (hosted)",
    audience: "A five-page website that we launch and host for you, with the first year included.",
    price: "£199",
    period: "including one year of hosting",
    items: [
      "Five custom-designed pages",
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
    audience:
      "A WordPress site that your team can edit themselves, with hosting included for the first year.",
    price: "£249",
    period: "including one year of hosting",
    items: [
      "WordPress website setup",
      "Edit your own content in WordPress",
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
      "See an AI assistant answering questions from your own documents before you commit to a full build.",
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
  {
    id: "desktop-app",
    icon: "desktop",
    tag: "DESKTOP APPLICATION",
    title: "Desktop application",
    audience:
      "Custom Java desktop software that processes data, produces reports and automates repeatable tasks.",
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
    "ai",
    "AI strategy and staff policy",
    "Identify where AI pays off for your organisation and agree safe, practical rules for staff and data.",
  ],
  [
    "documents",
    "Assistants on your documents",
    "Plan and test AI search across your policies, guidance and knowledge base, with the source of every answer shown.",
  ],
  [
    "automation",
    "Workflow automation",
    "Connect forms, email and the tools you already use so routine work is drafted, summarised and filed for approval.",
  ],
  [
    "code",
    "Build with AI coding tools",
    "Use GitHub Copilot, Claude Code, Cursor or Codex effectively, with an experienced engineer guiding the design and reviewing the code.",
  ],
  [
    "validate",
    "Review AI-built software",
    "Check AI-generated code for security, accessibility and performance before it reaches your customers.",
  ],
  [
    "cloud",
    "Hosting and go-live",
    "Set up your domain, business email, SSL and backups, then deploy on Azure, AWS or cPanel.",
  ],
];

export const consultancySteps = [
  {
    label: "Book",
    icon: "mail",
    text: "Send a short enquiry describing what you want to build, fix or understand.",
  },
  {
    label: "Work together",
    icon: "videoCall",
    text: "We meet online, share screens and make real progress on your project.",
    highlight: true,
  },
  {
    label: "Leave with a plan",
    icon: "plan",
    text: "You receive brief notes and clear next steps. Book more hours only if you need them.",
  },
];
