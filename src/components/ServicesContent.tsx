"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Arrow from "./Arrow";
import { useLanguage } from "./Language";
import { servicesCopy } from "../content/services";
import { asset } from "../lib/assets";

const serviceImages = ["branding", "design", "direction"];
const serviceIds = ["branding", "design", "creative-direction"];

export default function ServicesContent() {
  const { language } = useLanguage();
  const c = servicesCopy[language];
  const [active, setActive] = useState(0);
  const stepButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const focusNext = useRef(false);
  useEffect(() => {
    if (focusNext.current) {
      stepButtons.current[active]?.focus({ preventScroll: true });
      focusNext.current = false;
    }
  }, [active]);

  return (
    <>
      <Header />
      <main id="main" className="services-page">
        <section className="services-hero" aria-labelledby="services-title">
          <img
            className="services-background"
            src={asset("/images/services/hero.webp")}
            alt=""
            width="1440"
            height="700"
            fetchPriority="high"
          />
          <div className="services-hero-copy">
            <p className="eyebrow">{c.label}</p>
            <h1 id="services-title">
              {c.title[0]}
              <br />
              {c.title[1]}
            </h1>
            <p className="services-hero-intro">{c.introduction}</p>
            <a className="button espresso-button" href="#our-services">
              {c.servicesButton}
              <Arrow />
            </a>
          </div>
        </section>

        <section className="services-approach" aria-labelledby="approach-title">
          <img
            className="services-background"
            src={asset("/images/services/approach.webp")}
            alt=""
            width="1440"
            height="380"
            loading="lazy"
          />
          <div>
            <p className="eyebrow">{c.approachLabel}</p>
            <h2 id="approach-title" aria-label={c.approachTitle.join(" ")}>
              <span aria-hidden="true">
                {c.approachTitle[0].split("ë").map((part, index) => (
                  <span key={index}>
                    {index > 0 && <span className="seasons-diaeresis">e</span>}
                    {part}
                  </span>
                ))}
                <br />
                <em>{c.approachTitle[1]}</em>
              </span>
            </h2>
            <span className="services-rule" aria-hidden="true" />
            <p>{c.approachText}</p>
          </div>
        </section>

        <section
          className="services-offerings"
          id="our-services"
          aria-labelledby="offerings-title"
        >
          <h2 className="eyebrow" id="offerings-title">
            {c.label}
          </h2>
          <div className="offering-grid">
            {c.cards.map((card, index) => (
              <article
                className="offering-card"
                id={serviceIds[index]}
                key={serviceIds[index]}
              >
                <img
                  src={asset(`/images/services/${serviceImages[index]}.webp`)}
                  alt={card.alt}
                  width="445"
                  height="320"
                  loading="lazy"
                />
                <div className="offering-copy">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span className="services-rule" aria-hidden="true" />
                  <p>{card.details}</p>
                  <Link className="offering-project-link" href="/#work">
                    <span>{card.link}</span>
                    <span className="round-arrow" aria-hidden="true">
                      <Arrow />
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="services-process"
          id="process"
          aria-labelledby="process-title"
        >
          <div className="process-copy">
            <p className="eyebrow">{c.processLabel}</p>
            <h2 id="process-title">
              {c.processTitle[0]}
              <br />
              {c.processTitle[1]}
            </h2>
            <p className="process-intro">{c.processText}</p>
            <div className="process-steps">
              {c.steps.map((step, index) => (
                <div
                  className={`process-step${active === index ? " is-active" : ""}`}
                  key={index}
                >
                  <h3>
                    <button
                      ref={(element) => {
                        stepButtons.current[index] = element;
                      }}
                      id={`step-heading-${index}`}
                      className="process-step-toggle"
                      aria-expanded={active === index}
                      aria-controls={`step-panel-${index}`}
                      onClick={() => setActive(index)}
                    >
                      <span className="process-number">
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <span aria-hidden="true">/</span>
                        <span className="process-total">04</span>
                      </span>
                      <span className="process-step-name">{step.title}</span>
                      <span className="process-indicator" aria-hidden="true">
                        {active === index ? "−" : "+"}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`step-panel-${index}`}
                    role="region"
                    aria-labelledby={`step-heading-${index}`}
                    hidden={active !== index}
                    className="process-step-panel"
                  >
                    <p>{step.text}</p>
                    {index < 3 ? (
                      <button
                        className="button espresso-button"
                        onClick={() => {
                          focusNext.current = true;
                          setActive(index + 1);
                        }}
                      >
                        {c.next}
                        <Arrow />
                      </button>
                    ) : (
                      <a
                        className="button espresso-button"
                        href="#project-start"
                      >
                        {c.start}
                        <Arrow />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <img
            className="process-photo"
            src={asset("/images/services/process.webp")}
            alt={c.processAlt}
            width="720"
            height="730"
            loading="lazy"
          />
        </section>

        <section
          className="services-story"
          aria-labelledby="services-story-title"
        >
          <img
            className="services-background"
            src={asset("/images/services/story.webp")}
            alt=""
            width="1440"
            height="340"
            loading="lazy"
          />
          <div className="services-story-heading">
            <p className="eyebrow">{c.storyLabel}</p>
            <h2 id="services-story-title">
              {c.storyTitle[0]}
              <br />
              {c.storyTitle[1]}
            </h2>
          </div>
          <div className="services-story-copy">
            <p>{c.storyText}</p>
            <p className="story-keywords">{c.storyKeywords}</p>
          </div>
        </section>

        <section
          className="services-project-start"
          id="project-start"
          aria-labelledby="project-start-title"
        >
          <img
            className="services-background"
            src={asset("/images/services/cta.webp")}
            alt=""
            width="1440"
            height="450"
            loading="lazy"
          />
          <div>
            <p className="eyebrow">{c.nextLabel}</p>
            <h2 id="project-start-title">
              {c.nextTitle[0]} <em>{c.nextTitle[1]}</em>
            </h2>
            <p>{c.nextText}</p>
            <a className="button espresso-button" href="#contact">
              {c.start}
              <Arrow />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
