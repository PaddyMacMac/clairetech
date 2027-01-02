// Sample enquiries for the home page demonstration. Every scenario follows the
// same three steps, so a visitor can pick the kind of organisation closest to
// their own. All names, places and answers are invented sample data.
export const enquiryScenarios = [
  {
    id: "trades",
    tone: "violet",
    tab: "Trades & services",
    icon: "maintenance",
    quote:
      "Hi, our boiler stopped working this morning and we’re in M20. Can someone visit this week?",
    source: "Website form · 2 photos attached",
    tags: ["Job: boiler repair", "Area: M20", "Urgency: this week", "2 photos"],
    reply:
      "Thanks for getting in touch. We’re checking availability and will confirm possible appointment times shortly.",
    intake: "A short online form collects the job details, photos and postcode.",
  },
  {
    id: "charity",
    tone: "cyan",
    tab: "Charities & groups",
    icon: "people",
    quote:
      "I’d like to volunteer on Saturdays. Do I need a DBS check, and when is the next induction?",
    source: "Contact form",
    tags: ["Type: volunteer enquiry", "Availability: Saturdays", "Needs: DBS and induction dates"],
    reply:
      "Thank you for your interest. We’ll check our current volunteer guidance and induction dates, then get back to you.",
    intake: "The contact form captures who is asking and what they need to know.",
  },
  {
    id: "membership",
    tone: "pink",
    tab: "Membership bodies",
    icon: "documents",
    quote: "Could you send me the guidance on renewing my membership? I think mine is due soon.",
    source: "Member portal message",
    tags: ["Type: membership query", "Topic: renewal", "Member number: not provided"],
    reply:
      "Thanks for getting in touch. Please share your membership number and we’ll check your renewal date and send the relevant guidance.",
    intake: "Messages from the member portal arrive in one shared place.",
  },
] as const;
