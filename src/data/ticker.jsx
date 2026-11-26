import { consultancyTopics, specialistServices } from "./packages.jsx";
import { offerings, skills } from "./siteContent.jsx";

// The first row of the home page ticker: what we do.
export const tickerServices = [
  ...offerings.map(({ title, icon }) => ({ label: title, icon })),
  ...consultancyTopics.map(([icon, label]) => ({ label, icon })),
  ...specialistServices
    .filter(({ id }) => id !== "ai-review")
    .map(({ title, icon }) => ({ label: title, icon })),
];

// The second row: what we build with.
export const tickerSkills = skills;
