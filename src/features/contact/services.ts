import {
  applicationPackages,
  fixedPriceWebsitePackages,
  websitePlans,
} from "../services/packages.ts";
export const serviceOptions = [
  "Free 30-minute intro call",
  "AI and automation consultancy",
  "A website",
  "Custom software or an AI pilot",
  "Something else",
] as const;
export const defaultService = serviceOptions[4];
const [intro, consultancy, websites, applications] = serviceOptions;

export const enquiryServices: Readonly<Record<string, readonly string[]>> = {
  intro: [intro],
  readiness: [consultancy, "AI Readiness Review"],
  consultancy: [consultancy, "Hourly developer help"],
  "ai-review": [consultancy, "AI-built app review"],
  modernise: [applications, "Modernising an existing system"],
  "private-ai": [applications, "Private AI and integrations"],
  "desktop-app": [applications, "Desktop application"],
  ...Object.fromEntries(
    [...websitePlans, ...fixedPriceWebsitePackages].map(({ id, title }) => [id, [websites, title]]),
  ),
  ...Object.fromEntries(applicationPackages.map(({ id, title }) => [id, [applications, title]])),
};
