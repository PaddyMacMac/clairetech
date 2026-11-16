import { useState } from "react";
import { faqItems } from "../data/siteContent.jsx";
import { Icon, PageHero } from "../components/SiteComponents.jsx";

const FaqPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <>
      <PageHero
        tagline="Know what to expect before you get started."
        title="A little more clarity."
        text="Questions about AI, projects, pricing and ongoing care."
      />
      <section className="section">
        <div className="container faq-list accordion" id="service-questions">
          {faqItems.map(([question, answer], index) => {
            const isActive = activeIndex === index;
            const panelId = `faq-${index}`;
            const headingId = `faq-heading-${index}`;

            return (
              <div className="accordion-item" key={question}>
                <h2 className="accordion-header">
                  <button
                    className={`accordion-button ${isActive ? "" : "collapsed"}`}
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    id={headingId}
                    onClick={() =>
                      setActiveIndex(isActive ? null : index)
                    }
                  >
                    <Icon name="help" />
                    <span>{question}</span>
                  </button>
                </h2>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={headingId}
                  hidden={!isActive}
                  className={`accordion-collapse collapse ${isActive ? "show" : ""}`}
                >
                  <div className="accordion-body">{answer}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default FaqPage;
