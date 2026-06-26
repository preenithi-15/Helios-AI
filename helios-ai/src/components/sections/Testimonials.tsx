"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import Icon from "@/components/ui/Icon";

const T = [
  { name: "Sarah Chen",    role: "Head of Data Engineering", company: "Stripe",
    quote: "Helios AI cut our pipeline build time by 70%. What used to take a week now takes an afternoon. The self-healing feature alone has saved us from dozens of late-night incidents.",
    rating: 5, initial: "SC", colorVar: "var(--forsythia)" },
  { name: "Marcus Rivera", role: "CTO", company: "Linear",
    quote: "We migrated from a bespoke Python system to Helios in three days. The connector library is absurdly comprehensive, and the observability dashboard finally gives us the visibility we needed.",
    rating: 5, initial: "MR", colorVar: "var(--deep-saffron)" },
  { name: "Priya Nair",    role: "VP Engineering", company: "Notion",
    quote: "The modular architecture changed how our team thinks about data. We build reusable blocks once and compose them everywhere. Our data team now operates like a product team.",
    rating: 5, initial: "PN", colorVar: "var(--mystic-mint)" },
];

export default function Testimonials() {
  const [idx, setIdx]     = useState(0);
  const [anim, setAnim]   = useState(false); // drives transition
  const sectionRef        = useRef<HTMLElement>(null);

  // Scroll-reveal
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("revealed"); io.disconnect(); } },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = useCallback((next: number) => {
    setAnim(true);
    setTimeout(() => {
      setIdx((next + T.length) % T.length);
      setAnim(false);
    }, 220);
  }, []);

  return (
    <>
      <style>{CSS}</style>
      <section
        id="testimonials"
        ref={sectionRef}
        aria-labelledby="testimonials-heading"
        className="tes-section reveal"
      >
        <div className="tes-container">

          {/* Header */}
          <div className="section-header">
            <div className="section-eyebrow">
              <Icon name="arrow-trending-up" size={13} aria-hidden="true" />
              CUSTOMER STORIES
            </div>
            <h2 id="testimonials-heading" className="section-title">
              Loved by data teams{" "}
              <span className="section-title-accent">worldwide</span>
            </h2>
          </div>

          {/* Desktop: 3-col grid */}
          <div className="tes-grid reveal-stagger revealed" aria-label="Customer testimonials">
            {T.map((t, i) => (
              <article
                key={t.name}
                className={`tes-card glass-card${i === 1 ? " tes-card--featured" : ""}`}
                aria-label={`Testimonial from ${t.name}`}
              >
                <div className="tes-quote-mark" aria-hidden="true">&ldquo;</div>
                <div className="tes-stars" aria-label={`${t.rating} out of 5 stars`} role="img">
                  {"★".repeat(t.rating)}
                </div>
                <blockquote className="tes-quote">
                  <p>{t.quote}</p>
                </blockquote>
                <footer className="tes-person">
                  <div
                    className="tes-avatar"
                    style={{
                      background: `color-mix(in srgb, ${t.colorVar} 15%, transparent)`,
                      borderColor: `color-mix(in srgb, ${t.colorVar} 35%, transparent)`,
                      color: t.colorVar,
                    }}
                    aria-hidden="true"
                  >
                    {t.initial}
                  </div>
                  <div>
                    <cite className="tes-name">{t.name}</cite>
                    <p className="tes-role">{t.role} · {t.company}</p>
                  </div>
                </footer>
              </article>
            ))}
          </div>

          {/* Mobile: unified single carousel (shown on all breakpoints below lg) */}
          <div
            className="tes-carousel"
            aria-label="Customer testimonials"
            aria-live="polite"
            aria-atomic="true"
          >
            <article
              className={`tes-card tes-card--solo glass-card${anim ? " tes-card--exit" : ""}`}
              aria-label={`Testimonial ${idx + 1} of ${T.length} — from ${T[idx].name}`}
            >
              <div className="tes-quote-mark" aria-hidden="true">&ldquo;</div>
              <div className="tes-stars" aria-label={`${T[idx].rating} out of 5 stars`} role="img">
                {"★".repeat(T[idx].rating)}
              </div>
              <blockquote className="tes-quote">
                <p>{T[idx].quote}</p>
              </blockquote>
              <footer className="tes-person">
                <div
                  className="tes-avatar"
                  style={{
                    background: `color-mix(in srgb, ${T[idx].colorVar} 15%, transparent)`,
                    borderColor: `color-mix(in srgb, ${T[idx].colorVar} 35%, transparent)`,
                    color: T[idx].colorVar,
                  }}
                  aria-hidden="true"
                >
                  {T[idx].initial}
                </div>
                <div>
                  <cite className="tes-name">{T[idx].name}</cite>
                  <p className="tes-role">{T[idx].role} · {T[idx].company}</p>
                </div>
              </footer>
            </article>

            <div className="tes-controls">
              <button onClick={() => go(idx - 1)} className="tes-arrow" aria-label="Previous testimonial">
                <Icon name="chevron-left" size={20} aria-hidden="true" />
              </button>
              <div className="tes-dots" role="tablist" aria-label="Testimonials">
                {T.map((t, i) => (
                  <button
                    key={i}
                    role="tab"
                    aria-selected={i === idx}
                    aria-label={`Testimonial from ${t.name}`}
                    className={`tes-dot${i === idx ? " tes-dot--active" : ""}`}
                    onClick={() => go(i)}
                  />
                ))}
              </div>
              <button onClick={() => go(idx + 1)} className="tes-arrow" aria-label="Next testimonial">
                <Icon name="chevron-right" size={20} aria-hidden="true" />
              </button>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

const CSS = `
.tes-section { padding: clamp(5rem,10vw,8rem) 0; background: var(--oceanic-noir); }
.tes-container { max-width: 1280px; margin: 0 auto; padding: 0 clamp(1.25rem,5vw,3rem); }

/* Desktop: 3-col grid */
.tes-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 1.25rem; align-items: start; }
/* Mobile carousel hidden on desktop */
.tes-carousel { display: none; }

/* Breakpoint: below 1024px → hide grid, show carousel */
@media (max-width: 1023px) {
  .tes-grid    { display: none; }
  .tes-carousel { display: block; }
}

/* Card */
.tes-card {
  display: flex; flex-direction: column; gap: 1.1rem;
  padding: 1.75rem; border-radius: 16px; position: relative; overflow: hidden;
  transition: border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease;
}
.tes-card:hover { border-color: rgba(217,232,226,0.2); box-shadow: 0 12px 48px rgba(0,0,0,0.28); transform: translateY(-4px); }
.tes-card--featured {
  border-color: rgba(255,200,1,0.32) !important;
  background: rgba(255,200,1,0.04) !important;
  box-shadow: 0 0 0 1px rgba(255,200,1,0.12), 0 8px 40px rgba(255,200,1,0.08);
}
.tes-card--featured:hover { box-shadow: 0 0 0 1px rgba(255,200,1,0.25), 0 16px 56px rgba(255,200,1,0.14) !important; transform: translateY(-6px); }

/* Carousel slide animation */
.tes-card--solo { margin-bottom: 1.5rem; transition: opacity 220ms ease, transform 220ms ease; }
.tes-card--exit { opacity: 0; transform: translateX(-12px); }

.tes-quote-mark {
  position: absolute; top: 0.75rem; right: 1.25rem;
  font-family: Georgia, serif; font-size: 5rem; line-height: 1;
  color: var(--forsythia); opacity: 0.1; pointer-events: none; user-select: none;
}
.tes-stars { color: var(--forsythia); font-size: 0.88rem; letter-spacing: 0.12em; }
.tes-quote { flex: 1; }
.tes-quote p {
  font-family: var(--font-sans); font-size: 0.9rem; line-height: 1.74;
  color: var(--mystic-mint); opacity: 0.85; font-style: italic;
}
.tes-person { display: flex; align-items: center; gap: 0.85rem; margin-top: 0.25rem; }
.tes-avatar {
  display: flex; align-items: center; justify-content: center;
  width: 42px; height: 42px; border-radius: 50%; border: 1.5px solid;
  font-family: var(--font-display); font-size: 0.8rem; font-weight: 700; flex-shrink: 0;
}
.tes-name { font-family: var(--font-display); font-size: 0.88rem; font-weight: 700; color: var(--arctic-powder); font-style: normal; display: block; }
.tes-role { font-size: 0.74rem; color: var(--mystic-mint); opacity: 0.55; margin: 0.1rem 0 0; }

/* Controls */
.tes-controls { display: flex; align-items: center; justify-content: center; gap: 1rem; }
.tes-arrow {
  display: flex; align-items: center; justify-content: center;
  width: 42px; height: 42px; border-radius: 50%;
  border: 1px solid rgba(217,232,226,0.15); background: rgba(17,76,90,0.35);
  color: var(--mystic-mint); cursor: pointer;
  transition: border-color 180ms ease, background 180ms ease, transform 180ms ease, color 180ms ease;
}
.tes-arrow:hover { border-color: rgba(255,200,1,0.4); background: rgba(255,200,1,0.1); color: var(--forsythia); transform: scale(1.08); }
.tes-arrow:focus-visible { outline: 2px solid rgba(255,200,1,0.6); outline-offset: 2px; }
.tes-dots { display: flex; gap: 0.5rem; }
.tes-dot {
  width: 8px; height: 8px; border-radius: 50%; border: none;
  background: rgba(217,232,226,0.2); cursor: pointer;
  transition: background 250ms ease, transform 250ms ease, width 250ms ease;
}
.tes-dot--active { background: var(--forsythia); transform: scale(1.25); width: 20px; border-radius: 4px; }
`;
