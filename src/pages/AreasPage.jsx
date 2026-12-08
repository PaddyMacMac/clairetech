import { AreaMap } from "../components/AreaMap.jsx";
import { Band, InfoGrid } from "../components/CardGroups.jsx";
import { CTA, PageHero, SectionTitle } from "../components/SiteComponents.jsx";

const ways = [
  [
    "videoCall",
    "Online by default",
    "We meet over video and share screens, so your project never waits for a visit.",
  ],
  [
    "people",
    "In person when it helps",
    "Workshops, kick-offs and training can happen in person in Greater Manchester and the North East, by arrangement.",
  ],
  [
    "calculator",
    "Clear prices",
    "Published prices for websites and consultancy, and a written quote for custom software.",
  ],
  ["key", "Yours to keep", "You own your custom code, content and data, wherever you are based."],
];

// The local landing page: where we work, then how we work with people there.
const AreasPage = () => (
  <>
    <PageHero
      title="AI, software & websites"
      accent="for Greater Manchester & the North"
      text="ClaireTech is a Manchester studio. We help businesses, sole traders, charities and associations across Greater Manchester and the North of England save time with AI and automation, custom software, website design and hosting."
    />

    <section className="section" id="areas-we-serve">
      <div className="container">
        <SectionTitle
          title="Explore"
          accent="where we work"
          text="Choose an area, or select a place on the map, to see how we work there and which services you can start with."
        />
        <AreaMap />
      </div>
    </section>

    <Band id="working-together" alt title="How we work" accent="wherever you are">
      <InfoGrid items={ways} label="How we work with local organisations" />
    </Band>

    <CTA
      title="Based in Greater Manchester or the North?"
      text="Book a free 30-minute call. We’ll listen to what is taking your time and suggest a practical first step, with a price."
    />
  </>
);

export default AreasPage;
