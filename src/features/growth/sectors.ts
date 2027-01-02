// One entry per sector landing page. Also feeds the home page, footer and SEO.
export const sectors = [
  {
    path: "/ai-for-trades",
    icon: "briefcase",
    name: "Trades and local services",
    title: "AI for trades and local services",
    seoTitle: "AI for Trades & Local Businesses in Manchester",
    description:
      "Answer enquiries, chase quotes and cut evening admin. Practical AI and automation for Greater Manchester trades and local service businesses.",
    intro:
      "Spend your evenings off the paperwork. We help you reply to enquiries, follow up quotes and keep bookings straight.",
    jobs: [
      [
        "chat",
        "Missed enquiries",
        "Capture calls-to-action and web enquiries, draft a reply and remind you to send it.",
      ],
      [
        "documents",
        "Quotes and follow-ups",
        "Turn job notes into a draft quote, then prompt a polite follow-up.",
      ],
      [
        "flow",
        "Bookings and reminders",
        "Move details from messages into your diary without typing them twice.",
      ],
    ],
  },
  {
    path: "/ai-for-professional-services",
    icon: "documents",
    name: "Accountants, lawyers and consultancies",
    title: "AI for professional services",
    seoTitle: "AI for Accountants & Professional Firms, Manchester",
    description:
      "Private document search, client intake and drafting support for Greater Manchester accountancy, legal, property and consulting firms.",
    intro:
      "Find answers in your own files and shorten client intake, with access controls agreed first and a person approving the output.",
    jobs: [
      ["data", "Search your documents", "Ask a question and see the source passage it came from."],
      [
        "people",
        "Client intake",
        "Collect details and documents once, then route them to the right person.",
      ],
      [
        "shield",
        "Private by design",
        "Where information must stay in-house, we can run models on infrastructure you control.",
      ],
    ],
  },
  {
    path: "/ai-for-charities",
    icon: "people",
    name: "Charities and membership bodies",
    title: "AI for charities and membership bodies",
    seoTitle: "AI for Charities & Membership Bodies, Manchester",
    description:
      "Reduce member and volunteer admin with practical, responsible AI. Scope and price in writing for trustees. Manchester based, working UK wide.",
    intro:
      "Give staff and volunteers more time for your cause, with a plan your trustees can read and approve.",
    jobs: [
      [
        "chat",
        "Repeat member questions",
        "Draft answers from your current guidance for a person to check.",
      ],
      [
        "documents",
        "Funding and reporting",
        "Summarise activity records into a first draft for funder reports.",
      ],
      ["review", "A staff AI policy", "Agree what staff may and may not put into AI tools."],
    ],
  },
] as const;
