import { consultancyTopics, specialistServices } from "../services/packages.ts";
import { offerings } from "../../shared/siteContent.ts";

// The first row of the home page ticker: what we do.
export const tickerServices = [
  ...offerings.map(({ title, icon }) => ({ label: title, icon })),
  ...consultancyTopics.map(([icon, label]) => ({ label, icon })),
  ...specialistServices
    .filter(({ id }) => id !== "ai-review")
    .map(({ title, icon }) => ({ label: title, icon })),
];
