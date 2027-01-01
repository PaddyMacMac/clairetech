export const supportPortal = {
  id: "support-request-portal",
  title: "TSS Support request portal",
  kind: "Customer support portal",
  tone: "violet",
  image: "/assets/img/work-tickets.webp",
  imageAlt: "Support request portal showing the team queue summary and request filters",
  demo: "https://paddymacmac.github.io/techsavvy-tickets/demo",
  description: "A shared support portal for customers and engineers.",
  steps: [
    "Submit and track a request.",
    "View the shared engineer queue.",
    "Check reply deadlines.",
  ],
};

export const swapiProject = {
  title: "SWAPI Explorer",
  kind: "API data explorer",
  tone: "green",
  image: "/assets/img/work-swapi.webp",
  imageWidth: 888,
  imageHeight: 500,
  imageAlt: "SWAPI Explorer home screen with tabs for characters, films, planets and starships",
  demo: "https://paddymacmac.github.io/swapi-explorer/",
  description: "A searchable guide to the Star Wars universe.",
  steps: [
    "Browse characters, films and more.",
    "Jump to a specific record.",
    "Explore details and related entries.",
  ],
};

export const airPollutionTracker = {
  title: "Manchester Air Pollution Tracker",
  kind: "Air quality dashboard",
  tone: "blue",
  image: "/assets/img/work-mapt.webp",
  imageAlt: "Manchester Air Pollution Tracker hero asking how clean Manchester’s roadside air is",
  demo: "https://clairetech.uk/sites/mapt/",
  description: "An air quality and traffic dashboard for Manchester and Salford.",
  steps: [
    "Sign in with the sample account.",
    "Browse local monitoring sites.",
    "Compare readings with health guidelines.",
  ],
};

export const vectorBase = {
  id: "vectorbase-ai-search",
  title: "VectorBase",
  kind: "AI product search",
  tone: "violet",
  image: "/assets/img/work-vectorbase.jpg",
  imageWidth: 1280,
  imageHeight: 720,
  imageAlt: "VectorBase preview home page with an AI-powered search hero and network illustration",
  demo: "https://clairetech.uk/sites/vectorbase/preview.html",
  description: "Search a sample shop in everyday language and explore related products.",
  steps: [
    "Ask a question about the sample shop.",
    "See the records behind each answer.",
    "Explore related products by similarity.",
  ],
};

export const claireBet = {
  title: "ClaireBet Horse Racing",
  kind: "Racing form analyser",
  tone: "amber",
  image: "/assets/img/work-clairebet.webp",
  imageAlt: "ClaireBet home page with its racing headline and a sample top tip",
  demo: "https://clairetech.uk/sites/clairebet",
  description: "A form and odds analyser for British and Irish horse racing.",
  steps: [
    "Open a sample racecard.",
    "Compare runners’ form and conditions.",
    "See how form compares with the odds.",
  ],
};

export const exampleWebsites = [
  {
    title: "iDrive Chauffeurs",
    kind: "Chauffeur service",
    tone: "orange",
    image: "/assets/img/examples/idrive-chauffeurs-website.jpg",
    url: "https://idrivegroup.ie/",
    description: "Chauffeur services in Ireland, with fleet information and online booking.",
  },
  {
    title: "Bounce n Beyond",
    kind: "Leisure and activity park",
    tone: "violet",
    image: "/assets/img/examples/bounce-n-beyond-website.jpg",
    url: "https://bouncenbeyond.ie/",
    description:
      "A Dublin trampoline and activity park with information on play sessions, parties and tickets.",
  },
  {
    title: "Prudent Financial",
    kind: "Financial services",
    tone: "green",
    image: "/assets/img/examples/prudent-financial-environmental-investing.jpg",
    url: "https://prudentfinancial.ie/environmental-investing/about/",
    description: "An introduction to environmental investing from Prudent Financial.",
  },
  {
    title: "Renatus Capital Partners",
    kind: "Private equity",
    tone: "blue",
    image: "/assets/img/examples/renatus-capital-partners-website.jpg",
    url: "https://renatus.ie/",
    description:
      "An Irish private equity firm’s website featuring its investment approach and insights.",
  },
] as const;
