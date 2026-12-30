// Sample enquiries for the home page demonstration. Every scenario follows the
// same three steps, so a visitor can pick the kind of organisation closest to
// their own. All names, places and answers are invented sample data.
export const enquiryScenarios = [
  {
    id: "trades",
    tone: "blue",
    tab: "Trades & services",
    icon: "maintenance",
    quote:
      "Hi, our boiler stopped working this morning and we’re in M20. Can someone visit this week?",
    source: "Website form · 2 photos attached",
    tags: ["Job: boiler repair", "Area: M20", "Urgency: this week", "2 photos"],
    reply:
      "Thanks for getting in touch. We can visit on Thursday morning or Friday afternoon. Which suits you best?",
    intake: "A short online form collects the job details, photos and postcode.",
  },
  {
    id: "charity",
    tone: "green",
    tab: "Charities & groups",
    icon: "people",
    quote:
      "I’d like to volunteer on Saturdays. Do I need a DBS check, and when is the next induction?",
    source: "Contact form",
    tags: ["Type: volunteer enquiry", "Availability: Saturdays", "Needs: DBS and induction dates"],
    reply:
      "Thank you for offering your time. We arrange DBS checks for all volunteers, and there is an induction session next month. Shall we reserve you a place?",
    intake: "The contact form captures who is asking and what they need to know.",
  },
  {
    id: "membership",
    tone: "violet",
    tab: "Membership bodies",
    icon: "documents",
    quote: "Could you send me the guidance on renewing my membership? I think mine is due soon.",
    source: "Member portal message",
    tags: ["Type: membership query", "Topic: renewal", "Source: renewal guidance"],
    reply:
      "Hello, your renewal is due next month. Here is the renewal guidance and a link to renew online. Let us know if you have any questions.",
    intake: "Messages from the member portal arrive in one shared place.",
  },
] as const;

// What the demonstration promises, in terms of the visitor's own organisation.
export const enquiryBenefits = [
  [
    "launch",
    "Faster replies",
    "A draft is ready as soon as an enquiry arrives, so your team reviews instead of writing from scratch.",
  ],
  [
    "documents",
    "Nothing slips through",
    "Every enquiry is captured, summarised and filed in the tools you already use.",
  ],
  ["review", "You stay in control", "Nothing is sent to a customer until a person approves it."],
] as const;
