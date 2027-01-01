import { offerings } from "../../shared/siteContent.ts";

// The first row of the home page ticker: our services, in plain English.
export const tickerServices = [
  ...offerings.map(({ title, icon }) => ({ label: title, icon })),
  { label: "Workflow design", icon: "flow" },
  { label: "System integrations", icon: "cloud" },
  { label: "Support after launch", icon: "support" },
];

// The second row: what AI can do for a visitor.
export const tickerAi = [
  { label: "Draft replies for human review", icon: "mail" },
  { label: "Search your documents by asking", icon: "documents" },
  { label: "Summaries of forms and reports", icon: "review" },
  { label: "Connect tools and reduce re-keying", icon: "flow" },
  { label: "Clear content for search", icon: "web" },
  { label: "A person stays in charge", icon: "shield" },
];
