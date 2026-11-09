import { Button } from "./SharedComponents.jsx";
import { CheckIcon, RocketIcon } from "./Icons.jsx";
import {
  staticWebsiteBenefits,
  staticWebsiteFeatures,
  wordpressPackageBenefits,
  wordpressPackageFeatures,
  wordpressPackageTerms,
} from "../data/siteContent.jsx";

const FeatureList = ({ items, dark = false }) => (
  <ul className={`ticks${dark ? " dark" : ""}`}>
    {items.map((item) => (
      <li key={item}>
        <CheckIcon aria-hidden="true" />
        {item}
      </li>
    ))}
  </ul>
);

const WordpressPackage = () => (
  <article className="band website-package wordpress-package">
    <div>
      <p className="pill glass">First-year WordPress offer</p>
      <h2>
        WordPress website <em>£249</em>
      </h2>
      <p>
        A professional website your customers can use on any device, with
        company email setup, SSL and a year of hosting. WordPress also lets you
        keep everyday content up to date yourself.
      </p>
      <dl className="offer-terms">
        {wordpressPackageTerms.map(([label, description]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
      <Button to="/contact" variant="light" icon={RocketIcon}>
        Ask about the WordPress offer
      </Button>
    </div>
    <div className="package-benefits">
      <h3>Why choose WordPress?</h3>
      <FeatureList items={wordpressPackageBenefits} />
      <FeatureList items={wordpressPackageFeatures} />
    </div>
  </article>
);

const StaticWebsitePackage = () => (
  <article className="band website-package static-package">
    <div>
      <p className="pill glass">First-year static website offer</p>
      <h2>
        Simple static website <span>£199</span>
      </h2>
      <p className="package-description">
        A professionally designed, mobile-friendly website for a business that
        needs a clear online presence without the extra features of a content
        management system. We’ll agree the content and layout for up to five
        pages, such as Home, About, Services, FAQs and Contact.
      </p>
      <p className="package-description">
        Static pages are a good fit when your information changes occasionally,
        rather than every week. There’s no WordPress dashboard, theme or plugin
        upkeep; contact us if you need changes after launch.
      </p>
      <Button to="/contact" variant="light" icon={RocketIcon}>
        Ask about the static website
      </Button>
    </div>
    <div>
      <h3>What you get</h3>
      <FeatureList items={staticWebsiteBenefits} />
      <FeatureList items={staticWebsiteFeatures} />
      <p className="small package-exclusions">
        Domain registration, company email, copywriting and changes after
        launch are not included unless agreed in your quote. Hosting renewal
        after the first year is priced separately.
      </p>
    </div>
  </article>
);

const WebsitePackages = () => (
  <div className="website-packages">
    <WordpressPackage />
    <StaticWebsitePackage />
  </div>
);

export { WebsitePackages };
