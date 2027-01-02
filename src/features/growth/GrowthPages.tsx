import { Band } from "../../shared/CardGroups.tsx";
import { FeatureCard, FeatureGrid } from "../../shared/Cards.tsx";
import { CTA, PageHero, toneAt } from "../../shared/SiteComponents.tsx";
import { READINESS_REVIEW_PRICE } from "../../shared/siteContent.ts";
import { sectors } from "./sectors.ts";

const SectorPage = ({ sector }: { sector: (typeof sectors)[number] }) => (
  <>
    <PageHero
      title={sector.title}
      accent="in Greater Manchester"
      image="/assets/img/heroes/solutions.webp"
      text={sector.intro}
    />
    <Band id="jobs" title="Jobs worth" accent="fixing first">
      <FeatureGrid>
        {sector.jobs.map(([icon, title, text], index) => (
          <FeatureCard key={title} icon={icon} title={title} text={text} tone={toneAt(index)} />
        ))}
      </FeatureGrid>
    </Band>
    <CTA
      title="Not sure which job to start with?"
      text={`Our AI Readiness Review ranks three opportunities by effort and payoff for ${READINESS_REVIEW_PRICE}.`}
      action="Book a Readiness Review"
      to="/contact#readiness"
      icon="review"
    />
  </>
);

export const TradesPage = () => <SectorPage sector={sectors[0]} />;
export const ProfessionalPage = () => <SectorPage sector={sectors[1]} />;
export const CharitiesPage = () => <SectorPage sector={sectors[2]} />;

// Checked 1 January 2027. Recheck each programme quarterly.
const programmes = [
  [
    "ai",
    "ChallengeAI",
    "Funded AI adoption support for Greater Manchester SMEs, led by Manchester Metropolitan University, including a prototype accelerator and a Responsible AI SME Charter.",
    "https://www.mmu.ac.uk/news-and-events/news/story/new-challengeai-charter-helps-smes-adopt-ai-responsibly",
  ],
  [
    "projects",
    "Made Smarter Adoption",
    "For manufacturers and engineering firms: advice, leadership training and match funding for digital technology.",
    "https://www.madesmarter.uk/",
  ],
  [
    "people",
    "GM Business Growth Hub",
    "Free business support across Greater Manchester, a useful first conversation before you spend money.",
    "https://www.businessgrowthhub.com/",
  ],
] as const;

export const FundingPage = () => (
  <>
    <PageHero
      title="AI support for Greater Manchester businesses"
      accent="what is funded in 2027"
      image="/assets/img/heroes/areas-coverage.webp"
      text="Check free and funded help before paying anyone, including us. Eligibility and dates change, so confirm with each provider. We are not affiliated with these programmes."
    />
    <Band id="programmes" title="Where to" accent="look first">
      <FeatureGrid>
        {programmes.map(([icon, title, text, url], index) => (
          <FeatureCard
            key={title}
            icon={icon}
            title={title}
            tone={toneAt(index)}
            text={
              <>
                {text}{" "}
                <a href={url} rel="noopener noreferrer" target="_blank">
                  Visit {title}
                </a>
              </>
            }
          />
        ))}
      </FeatureGrid>
      <p className="section-note">Last checked 1 January 2027.</p>
    </Band>
    <CTA
      title="Want help turning a plan into a working tool?"
      text="Bring your idea or your programme prototype and we will suggest the next practical step."
      action="Book a free 30-minute call"
      to="/contact#intro"
      icon="videoCall"
    />
  </>
);
