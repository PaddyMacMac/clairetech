import { AreaMap } from "../components/AreaMap.jsx";
import { Band, InfoGrid } from "../components/CardGroups.jsx";
import { CTA, PageHero } from "../components/SiteComponents.jsx";

const workingArrangements = [
  [
    "videoCall",
    "Online by default",
    "We use video calls and screen sharing for meetings, demos and training across the UK.",
  ],
  [
    "people",
    "In-person workshops",
    "We can meet in person in Greater Manchester and the North East, by arrangement.",
  ],
  [
    "calculator",
    "Clear pricing",
    "See published prices for websites and consultancy. We quote custom software in writing.",
  ],
  ["key", "You own your work", "You own the custom code, content and data we create for you."],
];

const AreasPage = () => (
  <>
    <PageHero
      className="areas-hero"
      title="AI, software & websites"
      accent="for Manchester, the North & the whole UK"
      text="From our Manchester studio, we build websites, custom software and AI automations for businesses, sole traders, charities and associations. We work across the North of England and online throughout the UK."
    />

    <Band
      id="areas-we-serve"
      title="Explore"
      accent="where we work"
      text="Choose a region or select a place on the map to see how we can work with you."
    >
      <AreaMap />
    </Band>

    <Band id="working-together" alt title="How we work" accent="wherever you are">
      <InfoGrid items={workingArrangements} label="How we work with local organisations" />
    </Band>

    <CTA
      title="Based in Greater Manchester or the North?"
      text="Tell us what you’d like to improve. In a free 30-minute call, we’ll suggest a practical first step and explain what it would cost."
    />
  </>
);

export default AreasPage;
