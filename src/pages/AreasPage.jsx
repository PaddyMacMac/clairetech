import { Band, InfoGrid } from "../components/CardGroups.jsx";
import { FeatureCard, FeatureGrid } from "../components/Cards.jsx";
import { Icon } from "../components/Icon.jsx";
import { CTA, PageHero, SectionTitle, toneAt } from "../components/SiteComponents.jsx";
import { greaterManchesterBoroughs, northernRegions, offerings } from "../data/siteContent.jsx";

const regions = [
  ...northernRegions.map(([region, places]) => ["location", region, places]),
  ["web", "The rest of the UK", "Online, with the same prices and a written scope."],
];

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

// Where ClaireTech is based and the boroughs it serves, beside the heading.
const AreasCard = () => (
  <div className="areas-card">
    <p className="areas-card-title">
      <Icon name="location" />
      Based in Manchester
    </p>
    <ul className="area-chips" aria-label="Greater Manchester boroughs we serve">
      {greaterManchesterBoroughs.map((borough) => (
        <li key={borough}>{borough}</li>
      ))}
    </ul>
    <p className="areas-card-note">
      And online across the North of England and the rest of the UK.
    </p>
  </div>
);

// The local landing page: who we help where, and how we work with them.
const AreasPage = () => (
  <>
    <PageHero
      title="AI, software & websites"
      accent="for Greater Manchester & the North"
      text="ClaireTech is a Manchester studio. We help businesses, sole traders, charities and associations across Greater Manchester and the North of England save time with AI and automation, custom software, website design and hosting."
      aside={<AreasCard />}
    />

    <section className="section" id="local-services">
      <div className="container">
        <SectionTitle
          title="Services across"
          accent="Greater Manchester"
          text="AI consultancy, custom software, website design and managed hosting for organisations in Manchester, Salford, Trafford, Stockport and every other Greater Manchester borough."
        />
        <FeatureGrid>
          {offerings.map(
            ({ id, icon, title, price, pricePrefix, period, text, to, cta }, index) => (
              <FeatureCard
                key={id}
                icon={icon}
                title={title}
                price={{ amount: price, prefix: pricePrefix, period }}
                text={text}
                action={{ to, label: cta }}
                tone={toneAt(index)}
              />
            ),
          )}
        </FeatureGrid>
      </div>
    </section>

    <Band
      id="north-of-england"
      alt
      title="Across the North"
      accent="of England"
      text="We work with organisations in the North West, Yorkshire and the Humber and the North East, and online across the rest of the UK."
    >
      <InfoGrid items={regions} label="Regions we serve" />
    </Band>

    <Band id="working-together" title="How we work" accent="wherever you are">
      <InfoGrid items={ways} label="How we work with local organisations" />
    </Band>

    <CTA
      title="Based in Greater Manchester or the North?"
      text="Book a free 30-minute call. We’ll listen to what is taking your time and suggest a practical first step, with a price."
    />
  </>
);

export default AreasPage;
