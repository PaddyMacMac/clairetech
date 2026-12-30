import { useState } from "react";
import { HeadingLines, PageHero } from "../../shared/SiteComponents.tsx";
import { Icon } from "../../shared/Icon.tsx";
import { faqItems } from "../../shared/siteContent.ts";
import { useRouter } from "../../routing/Router.tsx";

const faqGroups = [
  { id: "ai", title: "AI, automation", accent: "& consultancy", icon: "ai" },
  { id: "websites", title: "Websites", accent: "& hosting", icon: "web" },
  { id: "projects", title: "Projects, pricing", accent: "& support", icon: "briefcase" },
];

const FaqPage = () => {
  const { isPhone } = useRouter();
  // Every answer starts closed. Phones keep one open at a time.
  const [openQuestions, setOpenQuestions] = useState(() => new Set<string>());

  const toggle = (question: string) =>
    setOpenQuestions((current) => {
      const next = new Set(isPhone ? [] : current);
      if (!current.has(question)) next.add(question);
      else next.delete(question);
      return next;
    });

  return (
    <>
      <PageHero
        title="Your questions."
        accent="Our answers."
        text="Answers about AI and automation, custom software, website design and hosting, pricing and ongoing support."
      />
      <section className="section">
        <div className="container faq-groups" id="service-questions">
          {faqGroups.map(({ id, title, accent, icon }) => (
            <section className="faq-group" aria-labelledby={`faq-group-${id}`} key={id}>
              <h2 className="section-title faq-group-title" id={`faq-group-${id}`}>
                <span className="icon-box">
                  <Icon name={icon} />
                </span>
                <HeadingLines accent={accent}>{title}</HeadingLines>
              </h2>
              <div className="faq-list">
                {faqItems
                  .filter(([, , category]) => category === id)
                  .map(([question, answer, , questionIcon], index) => {
                    const isOpen = openQuestions.has(question);
                    const panelId = `faq-${id}-${index}`;
                    const headingId = `faq-heading-${id}-${index}`;

                    return (
                      <div className="faq-item" key={question}>
                        <h3>
                          <button
                            className="faq-question"
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            id={headingId}
                            onClick={() => toggle(question)}
                          >
                            <Icon name={questionIcon} />
                            <span>{question}</span>
                          </button>
                        </h3>
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={headingId}
                          hidden={!isOpen}
                          className="faq-answer"
                        >
                          {answer}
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
