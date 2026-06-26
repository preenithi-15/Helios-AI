"use client";
import { useState, useEffect, useRef } from "react";
import Icon from "@/components/ui/Icon";

const FAQS = [
  { q: "Is there a free trial?",                      a: "Yes — every plan includes a 14-day free trial with no credit card required. You get full access to all features so you can evaluate Helios AI with real workloads." },
  { q: "How does the hybrid pricing model work?",     a: "You pay a base seat fee per user, plus a usage tier for events processed per month. Annual billing saves 20% across both components. Use the pricing calculator to find your exact cost." },
  { q: "Which data sources can I connect?",           a: "Helios AI ships with 200+ native connectors — Snowflake, BigQuery, Redshift, Salesforce, Stripe, PostgreSQL, MySQL, REST APIs, and S3-compatible stores. Custom connectors via our SDK." },
  { q: "What happens if a pipeline fails?",           a: "Our self-healing engine retries with exponential back-off, routes to dead-letter queues on repeated failure, and alerts via email, Slack, or PagerDuty. Most failures resolve without human intervention." },
  { q: "Is my data secure?",                          a: "All data in transit is encrypted with TLS 1.3 and at rest with AES-256. We are SOC 2 Type II certified, GDPR compliant, and support private deployment on your own cloud account." },
  { q: "Can I migrate from an existing system?",      a: "Our migration team provides guided onboarding from Airflow, dbt, Fivetran, or custom Python pipelines. Most teams complete migration in under two weeks." },
  { q: "What SLA do you offer?",                      a: "Professional plans include 99.9% uptime. Enterprise plans offer 99.99% with dedicated infrastructure, priority incident response, and a 24/7 support line." },
  { q: "Do you offer an API?",                        a: "Yes — every pipeline, connector, and run is accessible via REST and GraphQL APIs. We also provide a Terraform provider and Python SDK for infrastructure-as-code workflows." },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FAQ() {
  const [open, setOpen]   = useState<number | null>(null);
  const sectionRef        = useRef<HTMLElement>(null);

  // Scroll-reveal
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("revealed"); io.disconnect(); } },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = (i: number) => setOpen((p) => (p === i ? null : i));

  return (
    <>
      <style>{CSS}</style>
      <section
        id="faq"
        ref={sectionRef}
        aria-labelledby="faq-heading"
        className="faq-section reveal"
      >
        <div className="faq-container">

          {/* Header */}
          <div className="section-header">
            <div className="section-eyebrow">
              <Icon name="search" size={13} aria-hidden="true" />
              FREQUENTLY ASKED
            </div>
            <h2 id="faq-heading" className="section-title">
              Got <span className="section-title-accent">questions?</span>
            </h2>
            <p className="section-subtitle">Everything you need to know before you start.</p>
          </div>

          {/* FAQ list */}
          <ul className="faq-list" role="list">
            {FAQS.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={i} className={`faq-item${isOpen ? " faq-item--open" : ""}`}>
                  <h3 className="faq-h3">
                    <button
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`faq-body-${i}`}
                      id={`faq-btn-${i}`}
                      onClick={() => toggle(i)}
                    >
                      <span className="faq-num" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="faq-q">{item.q}</span>
                      <span
                        className={`faq-chevron${isOpen ? " faq-chevron--open" : ""}`}
                        aria-hidden="true"
                      >
                        <Icon name="chevron-up" size={18} />
                      </span>
                    </button>
                  </h3>

                  {/* Answer — hidden until click, CSS grid-row trick */}
                  <div
                    className="faq-body"
                    id={`faq-body-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    aria-hidden={!isOpen}
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="faq-body__inner">
                      <p className="faq-answer">{item.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Bottom CTA */}
          <div className="faq-cta">
            <p>Still have questions?</p>
            <a href="mailto:hello@heliosai.com" className="faq-cta__link">
              Talk to our team
              <Icon name="chevron-right" size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* FAQPage structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
        />
      </section>
    </>
  );
}

const CSS = `
.faq-section { padding: clamp(5rem,10vw,8rem) 0; background: transparent; }
.faq-container { max-width: 800px; margin: 0 auto; padding: 0 clamp(1.25rem,5vw,3rem); }

.faq-list { list-style: none; display: flex; flex-direction: column; gap: 0.5rem; }
.faq-h3 { margin: 0; }

.faq-item {
  border-radius: 14px;
  border: 1px solid rgba(217,232,226,0.08);
  background: rgba(17,76,90,0.15);
  overflow: hidden;
  transition: border-color 300ms ease, box-shadow 300ms ease;
}
.faq-item--open {
  border-color: rgba(255,200,1,0.32);
  box-shadow: 0 0 0 1px rgba(255,200,1,0.1), 0 8px 32px rgba(0,0,0,0.2);
  background: rgba(255,200,1,0.03);
}

.faq-trigger {
  width: 100%; display: flex; align-items: center; gap: 1rem;
  padding: 1.35rem 1.5rem;
  background: transparent; border: none; cursor: pointer; text-align: left;
}
.faq-trigger:focus-visible {
  outline: 2px solid rgba(255,200,1,0.6);
  outline-offset: -2px;
  border-radius: 13px;
}
.faq-num {
  font-family: var(--font-display); font-size: 0.7rem; font-weight: 700;
  color: var(--forsythia); opacity: 0.5; flex-shrink: 0; letter-spacing: 0.04em;
  transition: opacity 300ms ease;
}
.faq-item--open .faq-num { opacity: 1; }
.faq-q {
  font-family: var(--font-display); font-weight: 600; font-size: 1rem;
  color: var(--arctic-powder); flex: 1; text-align: left; line-height: 1.4;
  transition: color 300ms ease;
}
.faq-item--open .faq-q { color: var(--arctic-powder); }
.faq-chevron {
  display: flex; color: var(--mystic-mint); opacity: 0.45; flex-shrink: 0;
  transition: transform 300ms cubic-bezier(.4,0,.2,1), color 300ms ease, opacity 300ms ease;
}
.faq-chevron--open { transform: rotate(180deg); color: var(--forsythia); opacity: 1; }

/* Answer: hidden by default via grid-template-rows trick */
.faq-body {
  display: grid;
  transition: grid-template-rows 320ms cubic-bezier(.4,0,.2,1);
}
.faq-body__inner {
  overflow: hidden;
  padding: 0 1.5rem 0 4rem;
  display: flex; flex-direction: column;
}
/* Fade-in the answer text when opening */
.faq-answer {
  font-size: 0.915rem; line-height: 1.75;
  color: var(--mystic-mint); opacity: 0;
  padding-bottom: 1.35rem;
  transition: opacity 280ms ease 60ms;
}
.faq-item--open .faq-answer { opacity: 0.85; }

.faq-cta {
  display: flex; align-items: center; justify-content: center;
  gap: 0.75rem; margin-top: 3rem; flex-wrap: wrap;
  font-size: 0.9rem; color: var(--mystic-mint); opacity: 0.6;
}
.faq-cta__link {
  display: inline-flex; align-items: center; gap: 0.3rem;
  color: var(--forsythia); font-weight: 600; text-decoration: none; opacity: 1;
  transition: gap 180ms ease;
}
.faq-cta__link:hover { gap: 0.55rem; }

@media (max-width: 640px) {
  .faq-body__inner { padding-left: 1.5rem; }
  .faq-trigger { padding: 1.1rem 1.25rem; }
}
`;
