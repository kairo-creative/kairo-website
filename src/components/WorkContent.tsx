"use client";
import { useEffect, useRef, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Arrow from "./Arrow";
import { useLanguage } from "./Language";
import { asset } from "../lib/assets";
import {
  workCopy,
  workProjects,
  type WorkCategory,
  type WorkProject,
} from "../content/work";

const filters = ["all", "branding", "design", "creative-direction"] as const;

export default function WorkContent() {
  const { language } = useLanguage();
  const c = workCopy[language];
  const [filter, setFilter] = useState<WorkCategory | "all">("all");
  const [selected, setSelected] = useState<WorkProject | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible =
    filter === "all"
      ? workProjects
      : workProjects.filter((project) => project.categories.includes(filter));

  useEffect(() => {
    const category = new URLSearchParams(window.location.search).get(
      "category",
    );
    if (
      category === "branding" ||
      category === "design" ||
      category === "creative-direction"
    )
      setFilter(category);
  }, []);

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <>
      <Header />
      <main id="main" className="work-page">
        <section className="work-hero" aria-labelledby="work-title">
          <img
            src={asset("/images/work/hero-brand-corrected.webp")}
            alt=""
            width="1911"
            height="823"
            fetchPriority="high"
          />
          <div className="work-hero-copy">
            <p className="eyebrow">{c.label}</p>
            <h1 id="work-title">
              {c.title[0]}
              <br />
              {c.title[1]}
            </h1>
            <p>{c.introduction}</p>
            <a
              className="work-scroll"
              href="#selected-work"
              aria-label={c.selected}
            >
              <Arrow />
            </a>
          </div>
        </section>
        <section
          className="work-selection"
          id="selected-work"
          aria-labelledby="selected-work-title"
        >
          <div className="work-selection-heading">
            <h2 id="selected-work-title">{c.selected}</h2>
            <div className="work-filters" role="group" aria-label={c.label}>
              {filters.map((value) => (
                <button
                  key={value}
                  aria-pressed={filter === value}
                  aria-controls="work-grid"
                  onClick={() => setFilter(value)}
                >
                  {c[value]}
                </button>
              ))}
            </div>
          </div>
          <div id="work-grid" className="work-grid" aria-live="polite">
            {visible.map((project) => (
              <button
                className="work-project"
                data-project={project.slug}
                key={project.slug}
                onClick={() => setSelected(project)}
                aria-label={`${c.open}: ${project.name}`}
                aria-haspopup="dialog"
              >
                <span className="work-project-image">
                  <img
                    src={asset(project.cover)}
                    alt={project.name}
                    width="1200"
                    height="900"
                    loading="lazy"
                  />
                </span>
                <span className="work-project-caption">
                  <span>
                    <span className="work-project-name">{project.name}</span>
                    <span className="work-project-categories">
                      {project.categories
                        .map((category) => c[category])
                        .join(" · ")}
                    </span>
                  </span>
                  <span className="work-arrow" aria-hidden="true">
                    <Arrow />
                  </span>
                </span>
              </button>
            ))}
            {visible.length === 0 && <p className="work-empty">{c.empty}</p>}
          </div>
        </section>
        <section className="work-next" aria-labelledby="work-next-title">
          <p className="eyebrow">Kairo Creative</p>
          <h2 id="work-next-title">{c.next}</h2>
          <a className="button work-contact" href="#contact">
            {c.contact}
            <Arrow />
          </a>
        </section>
      </main>
      <Footer />
      <dialog
        ref={dialog}
        className="work-dialog"
        aria-labelledby="project-dialog-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {selected && (
          <div className="work-dialog-content">
            <button
              className="work-dialog-close"
              onClick={() => dialog.current?.close()}
              aria-label={c.close}
            >
              ×
            </button>
            <p className="eyebrow">
              {selected.categories.map((category) => c[category]).join(" · ")}
            </p>
            <h2 id="project-dialog-title">{selected.name}</h2>
            <p className="work-project-description">
              {selected.description[language]}
            </p>
            <h3 className="eyebrow">{c.scope}</h3>
            <p className="work-project-scope">
              {selected.deliverables[language]}
            </p>
            {selected.video && (
              <figure className="work-project-film">
                <h3 className="eyebrow">{c.videoLabel}</h3>
                <video
                  controls
                  playsInline
                  preload="none"
                  width="720"
                  height="1280"
                  poster={asset(selected.video.poster)}
                  aria-label={`${selected.name} — ${c.videoLabel}`}
                >
                  <source src={asset(selected.video.src)} type="video/mp4" />
                  <a href={asset(selected.video.src)}>{c.watchVideo}</a>
                </video>
                <figcaption>{selected.video.credit[language]}</figcaption>
              </figure>
            )}
            <div className="work-project-gallery">
              {selected.images.map((image, index) => (
                <img
                  key={image}
                  src={asset(image)}
                  alt={`${selected.name} — ${index + 1}`}
                  width="1400"
                  height="1000"
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
