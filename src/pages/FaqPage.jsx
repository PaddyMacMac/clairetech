import { useState } from "react";
import { faqItems } from "../data/siteContent.jsx";
import { HeadingLines, Icon, PageHero } from "../components/SiteComponents.jsx";

const faqGroups = [
  { id: "ai", title: "AI, automation", accent: "and consultancy", icon: "ai" },
  { id: "websites", title: "Websites", accent: "and hosting", icon: "web" },
  { id: "projects", title: "Projects, pricing", accent: "and support", icon: "briefcase" },
];

const FaqPage = () => {
  const [activeQuestion, setActiveQuestion] = useState(null);

  return (
    <>
      <PageHero
        title="Your questions."
        accent="Our answers."
        text="Answers about AI consultancy, website design and hosting, application development, and ongoing support."
      />
      <section className="section">
        <div className="container faq-groups" id="service-questions">
          {faqGroups.map(({ id, title, accent, icon }) => (
            <section className="faq-group" aria-labelledby={`faq-group-${id}`} key={id}>
              <h2 className="faq-group-title section-title" id={`faq-group-${id}`}>
                <span className="icon-box">
                  <Icon name={icon} />
                </span>
                <HeadingLines accent={accent}>{title}</HeadingLines>
              </h2>
              <div className="faq-list accordion">
                {faqItems
                  .filter(([, , category]) => category === id)
                  .map(([question, answer, , questionIcon], index) => {
                    const isActive = activeQuestion === question;
                    const panelId = `faq-${id}-${index}`;
                    const headingId = `faq-heading-${id}-${index}`;

                    return (
                      <div className="accordion-item" key={question}>
                        <h3 className="accordion-header">
                          <button
                            className={`accordion-button ${isActive ? "" : "collapsed"}`}
                            type="button"
                            aria-expanded={isActive}
                            aria-controls={panelId}
                            id={headingId}
                            onClick={() => setActiveQuestion(isActive ? null : question)}
                          >
                            <Icon name={questionIcon} />
                            <span>{question}</span>
                          </button>
                        </h3>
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
          ))}
        </div>
      </section>
    </>
  );
};

export default FaqPage;
