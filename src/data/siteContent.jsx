import {
  CloudUploadIcon,
  CircleHelpIcon,
  CodeIcon,
  CodeWindowIcon,
  DatabaseIcon,
  FolderCodeIcon,
  HomeIcon,
  InfoIcon,
  MailIcon,
  SettingsIcon,
  ServerIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "../components/Icons.jsx";

export const navigationLinks = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/portfolio", "Portfolio"],
  ["/about", "About"],
  ["/faqs", "FAQs"],
  ["/contact", "Contact"],
];

export const pageIcons = {
  "/": HomeIcon,
  "/services": SettingsIcon,
  "/portfolio": FolderCodeIcon,
  "/about": InfoIcon,
  "/faqs": CircleHelpIcon,
  "/contact": MailIcon,
};

export const services = [
  {
    id: "web",
    icon: CodeWindowIcon,
    title: "Website design & WordPress",
    text: "Make the right first impression with a fast, accessible website that works on phones, tablets and desktops. Clear navigation and enquiry journeys help customers understand your offer and take the next step.",
    detail:
      "Useful for: new businesses, outdated websites and services that are difficult to explain online. We can shape your content, create clearer calls to action and give you WordPress editing guidance, so routine changes are easier to handle yourself.",
  },
  {
    id: "hosting",
    icon: ServerIcon,
    title: "Website hosting & domains",
    text: "Keep your website and domain working together with hosting, SSL and DNS configured around your needs. We explain the setup, renewal costs and responsibilities so you know what you are paying for.",
    detail:
      "Useful for: bringing an existing domain and website into a clearer hosting arrangement. We can plan migrations, configure SSL and DNS, and explain who manages each part, helping you avoid confusion when changes or renewals are due.",
  },
  {
    id: "email",
    icon: MailIcon,
    title: "Professional company email",
    text: "Build trust with email on your own business domain. We help configure your mailboxes and DNS, and plan changes around your existing email so the move is carefully managed.",
    detail:
      "Useful for: presenting a consistent business identity and separating work from personal email. We can set up domain mailboxes, guide device connections and plan a migration around your existing setup, with mailbox requirements and recurring costs agreed first.",
  },
  {
    id: "app",
    icon: CodeIcon,
    title: "Bespoke Java web applications",
    text: "Replace repetitive admin with software built around your workflow. Customer portals, booking systems and internal tools bring information into one place and help your team spend less time moving data by hand.",
    detail:
      "Useful for: support queues, customer portals, booking workflows and internal tools. Java and Spring Boot services with React interfaces can bring tasks and information together, with sign-in and access designed around the people who need to use them.",
  },
  {
    id: "data",
    icon: DatabaseIcon,
    title: "Databases & integrations",
    text: "Turn disconnected information into a useful foundation for your business. We design structured databases and connect systems so your applications can share the right data with less duplicate entry.",
    detail:
      "Useful for: customer information spread across spreadsheets or systems that cannot share updates. We can design PostgreSQL or MySQL databases and connect APIs, agreeing what data moves, which system owns it and how exceptions are handled.",
  },
  {
    id: "cloud",
    icon: CloudUploadIcon,
    title: "Cloud deployment & delivery",
    text: "Get a clear route from development to a running service. We deploy to Azure or AWS and automate repeatable build and release steps, making future changes easier to manage.",
    detail:
      "Useful for: applications that are ready to launch or difficult to release consistently. Azure or AWS deployment, Docker and GitHub Actions can make releases more repeatable, with hosting responsibilities and expected running costs explained before you commit.",
  },
  {
    id: "care",
    icon: ShieldCheckIcon,
    title: "Website care & ongoing improvements",
    text: "Keep improving after launch. Agree a practical plan for updates, maintenance and new features, with clear ownership and scope so your website or application can grow with your business.",
    detail:
      "Useful for: businesses that want a clear route for changes after launch. We can scope WordPress updates, application enhancements and troubleshooting separately, prioritising useful improvements rather than leaving you with an open-ended support commitment.",
  },
  {
    id: "ai",
    icon: SparklesIcon,
    title: "Practical AI features",
    text: "Make existing information easier to find and use. We can add document search, summaries or drafting assistance to your application, with the intended users and data access considered from the start.",
    detail:
      "Useful for: exploring document search, summaries or drafting assistance inside an existing workflow. We can start with a focused proof of concept using Spring AI and, where appropriate, pgvector, checking usefulness, access permissions and review needs before wider use.",
  },
];

export const technologyStack = [
  "Java 25",
  "Spring Boot 4",
  "Spring AI",
  "Spring Security",
  "React 19",
  "PostgreSQL",
  "pgvector",
  "MySQL",
  "REST APIs",
  "Azure",
  "AWS",
  "Docker",
  "GitHub Actions",
  "Jenkins",
  "Tomcat",
  "Glassfish",
  "WordPress",
];

export const technicalCapabilities = [
  [
    "Back end",
    "Java 25, Spring Boot 4, Spring Security, Spring AI, REST APIs, layered architecture and SOLID design, with unit and integration tests.",
  ],
  [
    "Front end",
    "React 19 and Vite, with responsive, accessible interfaces that talk cleanly to your API.",
  ],
  [
    "Data and AI",
    "PostgreSQL, MySQL and pgvector, including retrieval features built with Spring AI.",
  ],
  [
    "Cloud and delivery",
    "Azure Static Web Apps, Container Apps and App Service; AWS Amplify and ECS; Docker; GitHub Actions and Jenkins pipelines; Tomcat and Glassfish servers.",
  ],
];

export const faqItems = [
  [
    "What is included in the £249 website package?",
    "The starter package covers a simple WordPress business website, responsive layouts, company email setup, SSL and 12 months of hosting. We agree the page count, mailbox requirements and exact scope before starting. Bespoke applications and larger features are quoted separately.",
  ],
  [
    "Can you redesign our existing website?",
    "Yes. We can review the existing content, navigation and design, then agree what to retain and improve. If you are moving hosting or changing URLs, we plan the migration and any redirects as part of the agreed work.",
  ],
  [
    "Do you provide hosting and company email?",
    "Yes. We can set up website hosting, connect your domain and configure business email. We review your existing DNS and mailboxes before changes, and explain what is included in the initial quote and ongoing renewals.",
  ],
  [
    "Can we keep our existing domain and email addresses?",
    "Usually, yes. We first check who controls the domain, the current DNS settings and how your email is hosted. We then agree a migration plan and any access needed before making changes.",
  ],
  [
    "Can you build a portal or connect our business systems?",
    "Yes. We build bespoke Java and React applications, including customer and staff portals, workflow tools and API integrations. We scope the features, users, data and hosting requirements with you before quoting.",
  ],
  [
    "Do you work with databases and cloud platforms?",
    "Yes. Our work includes PostgreSQL and MySQL, application APIs, Azure and AWS deployment, Docker and automated delivery pipelines. The recommended setup depends on your application, budget and support needs.",
  ],
  [
    "Will the website work on mobile and can we edit it ourselves?",
    "Responsive layouts are part of the website design. With WordPress, you can make everyday text and image changes yourself, and we provide a walkthrough of the editing basics at handover.",
  ],
  [
    "How long will the work take?",
    "Timing depends on the agreed scope, integrations and when content and feedback are available. We agree milestones before work begins and show you progress so you can review the result before launch.",
  ],
  [
    "What happens after the first year?",
    "Hosting and email need renewing. Renewal prices are agreed before you commit. Domain registration, paid plugins, maintenance and additional work are separate unless your quote explicitly includes them.",
  ],
  [
    "Can you help after launch?",
    "Yes. We can agree ongoing website care, troubleshooting or application improvements. Support hours, response expectations, update responsibilities and costs are set out in the arrangement you choose.",
  ],
  [
    "Who owns the finished website or application?",
    "Our approach is to hand over code you own in a repository you control. We agree account ownership and access at the start; third-party themes, plugins and services remain subject to their own licences and subscription terms.",
  ],
  [
    "How do we get started?",
    "Tell us about your business, the problem you want to solve and any existing site or systems. We will discuss a sensible scope, explain the options and agree the next steps and price before work starts.",
  ],
];

export const processSteps = [
  [
    "Tell us what you need",
    "We talk about your business, your customers and what the site or app should do.",
  ],
  [
    "Watch it take shape",
    "We agree the scope, we build it, and you review it before anything goes live.",
  ],
  [
    "Go live",
    "It’s deployed, your email works and you get a walkthrough of the essentials.",
  ],
];

export const starterPackageTerms = [
  [
    "Agreed scope",
    "A simple brochure website. We confirm page count, supplied content, mailbox requirements and delivery scope in writing before work starts.",
  ],
  [
    "First year · £249",
    "Responsive WordPress design, company email setup, SSL and 12 months of hosting.",
  ],
  [
    "Renewals",
    "Hosting and email renewal prices are agreed with you before year two.",
  ],
  [
    "Excluded unless quoted",
    "Domains, premium themes or plugins, e-commerce, copywriting, migrations and ongoing maintenance.",
  ],
];

export const starterPackageFeatures = [
  "Responsive design for every screen",
  "Company email on your domain",
  "12 months of hosting and SSL",
  "Edit text and images yourself",
];

export const servicesPackageFeatures = [
  "Professional WordPress design",
  "Mobile, tablet and desktop layouts",
  "Company email on your domain",
  "12 months of hosting and SSL",
  "Contact details and enquiry links",
];
