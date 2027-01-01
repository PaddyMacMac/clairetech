import { AreaMap } from "./AreaMap.tsx";
import { Band } from "../../shared/CardGroups.tsx";
import { CTA, PageHero } from "../../shared/SiteComponents.tsx";

const AreasPage = () => (
  <>
    <PageHero
      className="areas-hero"
      title="AI, software & websites"
      accent="for Manchester, the North & the whole UK"
      text="A Manchester-based team for practical software, websites and AI automation, working across the North and online across the UK."
    />

    <Band
      id="areas-we-serve"
      title="Explore"
      accent="where we work"
      text="Choose a region or select a place on the map to see how we can work with you."
    >
      <AreaMap />
    </Band>

    <CTA
      title="Based in Greater Manchester or the North?"
      text="Tell us what you’d like to improve. In a free 30-minute call, we’ll suggest a practical first step and explain what it would cost."
    />
  </>
);

export default AreasPage;
