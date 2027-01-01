import { offerings } from "../../shared/siteContent.ts";

// The first row of the home page ticker: our services, in plain English.
export const tickerServices = [
  ...offerings.map(({ title, icon }) => ({ label: title, icon })),
  { label: "Cutting repetitive admin", icon: "automation" },
  { label: "AI advice and training", icon: "people" },
  { label: "Website hosting and support", icon: "support" },
];

// The second row: what AI can do for a visitor.
export const tickerAi = [
  { label: "VectorBase AI search demo", icon: "ai" },
  { label: "Answer enquiries faster", icon: "mail" },
  { label: "Search your documents by asking", icon: "documents" },
  { label: "AI assistants for your team", icon: "ai" },
  { label: "Summaries of forms and reports", icon: "review" },
  { label: "Be found in AI answers", icon: "web" },
  { label: "A person stays in charge", icon: "shield" },
];
