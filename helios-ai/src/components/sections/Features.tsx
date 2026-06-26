"use client";

import { useState, useEffect } from "react";
import Icon from "@/components/ui/Icon";

const FEATURES = [
  { id: "orch",  icon: "cog-8-tooth",       tag: "Core Engine",    title: "Automated Orchestration", subtitle: "Set it once, automate forever",          desc: "Design complex multi-step pipelines with a visual editor. Schedule, trigger, and chain workflows with zero friction. Helios handles coordination so your team can focus on outcomes." },
  { id: "conn",  icon: "link-solid",         tag: "Connectivity",   title: "Universal Integrations",  subtitle: "200+ connectors out of the box",          desc: "Native connectors for Snowflake, BigQuery, Salesforce, Stripe, and 200+ sources. Go from zero to production-ready in under two minutes with guided setup." },
  { id: "heal",  icon: "arrow-path",         tag: "Reliability",    title: "Self-Healing Pipelines",  subtitle: "Auto-recovery from any failure",           desc: "Smart retry logic, circuit breakers, and dead-letter queues built in. When something breaks, Helios detects, reroutes, and notifies — no human intervention needed." },
  { id: "ana",   icon: "chart-pie",          tag: "Observability",  title: "Analytics & Insights",    subtitle: "Real-time metrics on every pipeline",     desc: "Live dashboards, execution traces, and cost attribution per run. Identify bottlenecks before they impact SLAs with AI-driven optimisation suggestions." },
  { id: "perf",  icon: "arrow-trending-up",  tag: "Scale",          title: "Scalable Performance",    subtitle: "From 1K to 1B rows — seamlessly",         desc: "Elastic compute that scales to your exact workload. Process petabytes with distributed execution, columnar storage, and incremental loading baked in." },
  { id: "mod",   icon: "cube-16-solid",      tag: "Dev Experience", title: "Modular Architecture",    subtitle: "Build once, compose everywhere",           desc: "Atomic, reusable pipeline blocks that snap together. Version-controlled, testable, and shareable across your entire organisation without copy-paste." },
] as const;

// [gridColumn, gridRow] for 3-column bento
const SPANS = [
  ["1 / 3", "1"],
  ["3",     "1 / 3"],
  ["1",     "2"],
  ["2",     "2"],
  ["1 / 3", "3"],
  ["3",     "3"],
];

export default function Features() {
  const [active, setActive] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = (e: MediaQueryList | MediaQueryListEvent) => setMobile(e.matches);
    sync(mq);
    mq.addEventListener("change", sync as EventListener);
    return () => mq.removeEventListener("change", sync as EventListener);
  }, []);

  const toggle = (i: number) => setActive((prev) => (prev === i ? null : i));

  return (
    <>
      <style>{CSS}</style>
      <section id="features" aria-labelledby="features-heading" className="features-section">
        <div className="features-container">
          {/* Header */}
          <div className="features-header">
            <div className="features-eyebrow">
              <Icon name="cog-8-tooth" size={13} aria-hidden="true" />
              PLATFORM CAPABILITIES
            </div>
            <h2 id="features-heading" className="features-title">
              Everything you need to{" "}
              <span className="features-title-accent">move faster</span>
            </h2>
            <p className="features-subtitle">
              Six powerful capabilities. One unified platform.
            </p>
          </div>

          {/* Desktop Bento */}
          {!mobile && (
            <div className="bento-grid" role="list">
              {FEATURES.map((f, i) => (
                <article
                  key={f.id}
                  role="listitem"
                  className={`bento-card${active === i ? " bento-card--active" : ""}${i === 0 ? " bento-card--hero" : ""}`}
                  style={{ gridColumn: SPANS[i][0], gridRow: SPANS[i][1] }}
                  onClick={() => toggle(i)}
                  aria-pressed={active === i}
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && toggle(i)}
                >
                  <div className="bento-glow" aria-hidden="true" />
                  <div className="bento-card__inner">
                    <div className="bento-icon-wrap">
                      <Icon name={f.icon} size={i === 0 ? 28 : 22} aria-hidden="true" />
                    </div>
                    <span className="bento-tag">{f.tag}</span>
                    <h3 className="bento-card__title">{f.title}</h3>
                    <p className="bento-card__sub">{f.subtitle}</p>
                    <p className={`bento-card__desc${active === i ? " bento-card__desc--visible" : ""}`}>
                      {f.desc}
                    </p>
                    {active === i && (
                      <span className="bento-card__learn">
                        Learn more
                        <Icon name="chevron-right" size={14} aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Mobile Accordion */}
          {mobile && (
            <div className="accordion" role="list">
              {FEATURES.map((f, i) => {
                const isOpen = active === i;
                return (
                  <div key={f.id} className={`accordion-item${isOpen ? " accordion-item--open" : ""}`} role="listitem">
                    <button
                      className="accordion-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`acc-body-${f.id}`}
                      id={`acc-btn-${f.id}`}
                      onClick={() => toggle(i)}
                    >
                      <div className="accordion-trigger__left">
                        <span className={`acc-icon-wrap${isOpen ? " acc-icon-wrap--open" : ""}`}>
                          <Icon name={f.icon} size={18} aria-hidden="true" />
                        </span>
                        <span className="accordion-trigger__title">{f.title}</span>
                      </div>
                      <span className={`acc-chevron${isOpen ? " acc-chevron--open" : ""}`}>
                        <Icon name="chevron-down" size={18} aria-hidden="true" />
                      </span>
                    </button>

                    {/* Grid-row accordion body — no JS height needed */}
                    <div
                      className="accordion-body"
                      id={`acc-body-${f.id}`}
                      role="region"
                      aria-labelledby={`acc-btn-${f.id}`}
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="accordion-body__inner">
                        <p className="accordion-sub">{f.subtitle}</p>
                        <p className="accordion-desc">{f.desc}</p>
                        <span className="accordion-tag">{f.tag}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

/* ─── Scoped CSS ──────────────────────────────────────────────────── */
const CSS = `
.features-section {
  position: relative;
  padding: clamp(5rem, 10vw, 8rem) 0;
  background-color: transparent;
  overflow: hidden;
}

/* Ambient top glow */
.features-section::before {
  content: '';
  position: absolute;
  top: -120px; left: 50%;
  transform: translateX(-50%);
  width: 600px; height: 400px;
  background: radial-gradient(ellipse, rgba(255,200,1,0.07) 0%, transparent 70%);
  pointer-events: none;
}

.features-container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 clamp(1.25rem, 5vw, 3rem);
}

/* ── Header ── */
.features-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1rem;
  margin-bottom: clamp(3rem, 5vw, 4.5rem);
  animation: fadeInUp 0.8s ease-out both;
}
.features-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  border: 1px solid rgba(217,232,226,0.15);
  background: rgba(17,76,90,0.35);
  font-family: var(--font-display);
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  color: var(--mystic-mint);
}
.features-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--arctic-powder);
}
.features-title-accent {
  background: linear-gradient(125deg, var(--forsythia), var(--deep-saffron));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.features-subtitle {
  font-size: 1.05rem;
  color: var(--mystic-mint);
  opacity: 0.75;
}

/* ── Bento Grid ── */
.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: minmax(200px, auto);
  gap: 1rem;
}

.bento-card {
  position: relative;
  border-radius: 16px;
  border: 1px solid rgba(217,232,226,0.08);
  background: rgba(17,76,90,0.18);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  cursor: pointer;
  overflow: hidden;
  outline: none;
  transition:
    border-color 180ms ease,
    box-shadow   180ms ease,
    transform    180ms ease;
  animation: fadeInUp 0.7s ease-out both;
}
.bento-card:nth-child(1) { animation-delay: 0.05s; }
.bento-card:nth-child(2) { animation-delay: 0.1s; }
.bento-card:nth-child(3) { animation-delay: 0.15s; }
.bento-card:nth-child(4) { animation-delay: 0.2s; }
.bento-card:nth-child(5) { animation-delay: 0.25s; }
.bento-card:nth-child(6) { animation-delay: 0.3s; }

.bento-card:hover {
  border-color: rgba(255,200,1,0.25);
  box-shadow: 0 0 0 1px rgba(255,200,1,0.1), 0 8px 40px rgba(0,0,0,0.35);
  transform: translateY(-3px);
}
.bento-card:focus-visible {
  border-color: rgba(255,200,1,0.5);
  box-shadow: 0 0 0 2px rgba(255,200,1,0.3);
}
.bento-card--active {
  border-color: rgba(255,200,1,0.45) !important;
  box-shadow: 0 0 0 1px rgba(255,200,1,0.2), 0 12px 48px rgba(255,200,1,0.12) !important;
  background: rgba(255,200,1,0.06) !important;
  transform: translateY(-3px);
}
.bento-card--hero .bento-card__title { font-size: 1.45rem; }
.bento-card--hero .bento-icon-wrap   { width: 52px; height: 52px; }

/* Spotlight glow that follows the card shape */
.bento-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 30% 30%,
    rgba(255,200,1,0.06) 0%,
    transparent 60%
  );
  opacity: 0;
  transition: opacity 180ms ease;
  pointer-events: none;
}
.bento-card:hover .bento-glow,
.bento-card--active .bento-glow { opacity: 1; }

.bento-card__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  height: 100%;
  padding: clamp(1.25rem, 2.5vw, 1.75rem);
}

.bento-icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px; height: 44px;
  border-radius: 10px;
  background: rgba(17,76,90,0.7);
  border: 1px solid rgba(217,232,226,0.12);
  color: var(--forsythia);
  flex-shrink: 0;
  transition: background 180ms ease, transform 180ms ease;
}
.bento-card:hover .bento-icon-wrap,
.bento-card--active .bento-icon-wrap {
  background: rgba(255,200,1,0.15);
  transform: scale(1.08);
}

.bento-tag {
  font-family: var(--font-display);
  font-size: 0.65rem;
  letter-spacing: 0.1em;
  color: var(--deep-saffron);
  text-transform: uppercase;
}
.bento-card__title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.15rem;
  line-height: 1.2;
  color: var(--arctic-powder);
  margin: 0;
}
.bento-card__sub {
  font-size: 0.85rem;
  color: var(--mystic-mint);
  opacity: 0.7;
  line-height: 1.4;
}
.bento-card__desc {
  font-size: 0.875rem;
  color: var(--mystic-mint);
  line-height: 1.65;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 180ms ease, transform 180ms ease;
  flex: 1;
}
.bento-card__desc--visible {
  opacity: 0.88;
  transform: translateY(0);
}
.bento-card:hover .bento-card__desc {
  opacity: 0.75;
  transform: translateY(0);
}
.bento-card__learn {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-family: var(--font-sans);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--forsythia);
  margin-top: auto;
  animation: fadeInUp 0.25s ease-out both;
}

/* ── Accordion ── */
.accordion {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.accordion-item {
  border-radius: 12px;
  border: 1px solid rgba(217,232,226,0.1);
  background: rgba(17,76,90,0.2);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  overflow: hidden;
  transition: border-color 350ms ease, box-shadow 350ms ease;
}
.accordion-item--open {
  border-color: rgba(255,200,1,0.35);
  box-shadow: 0 0 0 1px rgba(255,200,1,0.12), 0 8px 32px rgba(0,0,0,0.25);
}

.accordion-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.1rem 1.25rem;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
}
.accordion-trigger__left {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}
.acc-icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px; height: 36px;
  border-radius: 8px;
  background: rgba(17,76,90,0.7);
  border: 1px solid rgba(217,232,226,0.1);
  color: var(--forsythia);
  flex-shrink: 0;
  transition: background 350ms ease;
}
.acc-icon-wrap--open { background: rgba(255,200,1,0.15); }

.accordion-trigger__title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--arctic-powder);
}
.acc-chevron {
  display: flex;
  color: var(--mystic-mint);
  opacity: 0.6;
  transition: transform 350ms cubic-bezier(0.4,0,0.2,1);
  flex-shrink: 0;
}
.acc-chevron--open {
  transform: rotate(-180deg);
  opacity: 1;
  color: var(--forsythia);
}

/* Grid-row trick for smooth height animation with no JS measurement */
.accordion-body {
  display: grid;
  transition: grid-template-rows 350ms cubic-bezier(0.4,0,0.2,1);
}
.accordion-body__inner {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0 1.25rem 1.25rem;
}
.accordion-sub {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--deep-saffron);
}
.accordion-desc {
  font-size: 0.9rem;
  line-height: 1.65;
  color: var(--mystic-mint);
  opacity: 0.85;
}
.accordion-tag {
  display: inline-block;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  border: 1px solid rgba(217,232,226,0.15);
  font-family: var(--font-display);
  font-size: 0.65rem;
  letter-spacing: 0.08em;
  color: var(--mystic-mint);
  text-transform: uppercase;
  width: fit-content;
}

@media (max-width: 767px) {
  .bento-grid { grid-template-columns: 1fr; }
}
`;
