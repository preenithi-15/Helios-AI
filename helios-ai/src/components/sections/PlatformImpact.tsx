"use client";

import { useEffect, useRef } from "react";
import Icon from "@/components/ui/Icon";

/* ─── Metric definitions ───────────────────────────────────────────── */
const METRICS = [
  {
    id: "uptime",
    prefix: "", value: 99.99, unit: "%", decimals: 2,
    label: "Platform Availability",
    desc: "Measured across all regions on a rolling 12-month window. Financially guaranteed on Enterprise plans.",
    icon: "arrow-path" as const,
    tag: "Infrastructure",
    hero: true,          // spans 2 columns, taller
    liveStatus: true,
  },
  {
    id: "latency",
    prefix: "<", value: 100, unit: "ms", decimals: 0,
    label: "Median Workflow Latency",
    desc: "P50 trigger-to-execution across our global distributed scheduler.",
    icon: "cog-8-tooth" as const,
    tag: "Performance",
    hero: false,
  },
  {
    id: "connectors",
    prefix: "", value: 50, unit: "+", decimals: 0,
    label: "Native Connectors",
    desc: "Pre-built, certified integrations with zero-config drift.",
    icon: "link-solid" as const,
    tag: "Connectivity",
    hero: false,
  },
  {
    id: "events",
    prefix: "", value: 2, unit: "B+ / mo", decimals: 0,
    label: "Events Processed",
    desc: "Monthly throughput across all customer workloads on shared infrastructure.",
    icon: "chart-pie" as const,
    tag: "Scale",
    hero: false,
  },
  {
    id: "security",
    prefix: "", value: null, display: "SOC 2", unit: "Type II",
    label: "Security Certified",
    desc: "Annual third-party audits. AES-256 at rest, TLS 1.3 in transit, private-cloud deployable.",
    icon: "cube-16-solid" as const,
    tag: "Security",
    hero: false,
  },
  {
    id: "speedup",
    prefix: "", value: 340, unit: "%", decimals: 0,
    label: "Faster Pipeline Delivery",
    desc: "Median improvement in deployment frequency after 90 days on the platform.",
    icon: "arrow-trending-up" as const,
    tag: "Outcomes",
    hero: false,
  },
];

/* Ease-out quart */
const ease = (t: number) => 1 - Math.pow(1 - t, 4);

function runCountUp(
  el: HTMLElement,
  target: number,
  decimals: number,
  prefix: string,
  suffix: string,
  duration = 1800
) {
  const start = performance.now();
  const tick  = (now: number) => {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = prefix + (ease(p) * target).toFixed(decimals) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ─── Grid span map (3-column grid) ───────────────────────────────── */
const SPANS = [
  { col: "1 / 3", row: "1" },   // hero uptime — wide
  { col: "3",     row: "1" },   // latency
  { col: "1",     row: "2" },   // connectors
  { col: "2",     row: "2" },   // events
  { col: "3",     row: "2" },   // security
  { col: "1 / 4", row: "3" },   // speedup — full-width banner
];

export default function PlatformImpact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();

        /* Reveal section */
        section.classList.add("revealed");

        /* Trigger count-up on all numeric value elements */
        section.querySelectorAll<HTMLElement>("[data-countup]").forEach((el) => {
          const target   = parseFloat(el.dataset.target  ?? "0");
          const decimals = parseInt(el.dataset.decimals  ?? "0", 10);
          const prefix   = el.dataset.prefix ?? "";
          const suffix   = el.dataset.suffix ?? "";
          const delay    = parseInt(el.dataset.delay ?? "0", 10);
          setTimeout(() => runCountUp(el, target, decimals, prefix, suffix), delay);
        });

        /* Fade-in non-numeric static displays */
        section.querySelectorAll<HTMLElement>("[data-fadein]").forEach((el) => {
          const delay = parseInt(el.dataset.delay ?? "0", 10);
          el.animate(
            [{ opacity: 0, transform: "translateY(12px)" },
             { opacity: 1, transform: "translateY(0)" }],
            { duration: 700, delay, fill: "forwards", easing: "cubic-bezier(0.2,0,0,1)" }
          );
        });
      },
      { threshold: 0.12 }
    );

    io.observe(section);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <style>{CSS}</style>
      <section
        id="platform-impact"
        ref={sectionRef}
        aria-labelledby="impact-heading"
        className="pi-section reveal"
      >
        <div className="pi-container">

          {/* Header */}
          <div className="section-header pi-header">
            <div className="section-eyebrow">
              <Icon name="arrow-trending-up" size={13} aria-hidden="true" />
              PLATFORM IMPACT
            </div>
            <h2 id="impact-heading" className="section-title">
              Built for production{" "}
              <span className="section-title-accent">at any scale</span>
            </h2>
            <p className="section-subtitle">
              Real numbers. No fabricated reviews. Just infrastructure you can rely on.
            </p>
          </div>

          {/* Metric grid */}
          <div className="pi-grid" role="list" aria-label="Platform metrics">
            {METRICS.map((m, i) => (
              <article
                key={m.id}
                role="listitem"
                className={`pi-card glass-card${m.hero ? " pi-card--hero" : ""}${m.id === "speedup" ? " pi-card--banner" : ""}`}
                style={{ gridColumn: SPANS[i].col, gridRow: SPANS[i].row }}
                aria-label={`${m.label}: ${m.display ?? (m.prefix + m.value + m.unit)}`}
              >
                {/* Ambient glow layer */}
                <div className="pi-card__glow" aria-hidden="true" />

                <div className="pi-card__inner">
                  {/* Top row */}
                  <div className="pi-card__top">
                    <div className="pi-icon-wrap">
                      <Icon name={m.icon} size={m.hero ? 26 : 20} aria-hidden="true" />
                    </div>
                    <span className="pi-tag">{m.tag}</span>
                    {m.liveStatus && (
                      <span className="pi-live" aria-label="Live status indicator">
                        <span className="pi-live__dot" aria-hidden="true" />
                        Live
                      </span>
                    )}
                  </div>

                  {/* Metric value */}
                  <div className={`pi-value-wrap${m.hero ? " pi-value-wrap--hero" : ""}${m.id === "speedup" ? " pi-value-wrap--banner" : ""}`}>
                    {m.value !== null ? (
                      <span
                        className="pi-value"
                        data-countup
                        data-target={m.value}
                        data-decimals={m.decimals ?? 0}
                        data-prefix={m.prefix ?? ""}
                        data-suffix={m.unit}
                        data-delay={i * 80}
                        aria-live="polite"
                      >
                        {/* Initial state before count-up fires */}
                        {m.prefix}0{m.unit}
                      </span>
                    ) : (
                      <span
                        className="pi-value"
                        data-fadein
                        data-delay={i * 80}
                        style={{ opacity: 0 }}
                        aria-label={`${m.display} ${m.unit}`}
                      >
                        {m.display}
                        <span className="pi-value__sub">{m.unit}</span>
                      </span>
                    )}
                  </div>

                  {/* Label + description */}
                  <div className="pi-card__body">
                    <p className="pi-label">{m.label}</p>
                    <p className="pi-desc">{m.desc}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Footer note */}
          <p className="pi-footnote">
            <Icon name="link" size={12} aria-hidden="true" />
            Metrics are independently verified. Enterprise SLA documentation available upon request.
          </p>
        </div>
      </section>
    </>
  );
}

/* ─── Scoped styles ────────────────────────────────────────────────── */
const CSS = `
.pi-section {
  padding: clamp(5rem,10vw,8rem) 0;
  background: transparent;
  position: relative;
  overflow: hidden;
}
.pi-section::before {
  content: '';
  position: absolute;
  top: 50%; left: 50%; transform: translate(-50%,-50%);
  width: 800px; height: 600px;
  background: radial-gradient(ellipse, rgba(255,200,1,0.05) 0%, transparent 65%);
  pointer-events: none;
}

.pi-container { max-width: 1280px; margin: 0 auto; padding: 0 clamp(1.25rem,5vw,3rem); }
.pi-header { margin-bottom: clamp(3rem,5vw,4.5rem); }

/* ── Grid ── */
.pi-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto auto auto;
  gap: 1rem;
}

/* ── Card base ── */
.pi-card {
  position: relative;
  border-radius: 18px;
  overflow: hidden;
  transition: border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease;
  animation: none; /* driven by IntersectionObserver, not load */
}
.pi-card:hover {
  border-color: rgba(255,200,1,0.22);
  box-shadow: 0 12px 48px rgba(0,0,0,0.3);
  transform: translateY(-4px);
}
.pi-card:hover .pi-card__glow { opacity: 1; }

/* Hero card */
.pi-card--hero {
  min-height: 260px;
  border-color: rgba(255,200,1,0.18);
  background: linear-gradient(135deg, rgba(17,76,90,0.35) 0%, rgba(17,76,90,0.18) 100%) !important;
}
.pi-card--hero .pi-value { font-size: clamp(3.5rem,7vw,5.5rem); }

/* Full-width banner card */
.pi-card--banner {
  min-height: auto;
  background: linear-gradient(90deg, rgba(255,200,1,0.06) 0%, rgba(17,76,90,0.18) 60%, rgba(255,153,50,0.06) 100%) !important;
  border-color: rgba(255,200,1,0.12);
}
.pi-card--banner .pi-card__inner { flex-direction: row; align-items: center; flex-wrap: wrap; gap: 1.5rem; }
.pi-card--banner .pi-value-wrap--banner { flex-shrink: 0; }
.pi-card--banner .pi-card__body { flex: 1; min-width: 200px; }
.pi-card--banner .pi-card__top { flex-direction: row; }

/* Spotlight glow */
.pi-card__glow {
  position: absolute; inset: 0;
  background: radial-gradient(circle at 25% 25%, rgba(255,200,1,0.07) 0%, transparent 55%);
  opacity: 0;
  transition: opacity 180ms ease;
  pointer-events: none;
}
.pi-card--hero .pi-card__glow { opacity: 0.6; }

/* Inner layout */
.pi-card__inner {
  position: relative; z-index: 1;
  display: flex; flex-direction: column; gap: 1rem;
  padding: clamp(1.25rem,2.5vw,1.75rem); height: 100%;
}

/* Top row */
.pi-card__top { display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap; }
.pi-icon-wrap {
  display: flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: 10px;
  background: rgba(17,76,90,0.7);
  border: 1px solid rgba(217,232,226,0.12);
  color: var(--forsythia); flex-shrink: 0;
  transition: background 180ms ease, transform 180ms ease;
}
.pi-card:hover .pi-icon-wrap { background: rgba(255,200,1,0.16); transform: scale(1.08) rotate(-4deg); }
.pi-card--hero .pi-icon-wrap { width: 48px; height: 48px; }

.pi-tag {
  font-family: var(--font-display); font-size: 0.64rem;
  letter-spacing: 0.1em; text-transform: uppercase;
  color: var(--deep-saffron);
}

/* Live status badge */
.pi-live {
  display: inline-flex; align-items: center; gap: 0.35rem;
  padding: 0.2rem 0.6rem; border-radius: 999px;
  background: rgba(8,213,74,0.1);
  border: 1px solid rgba(8,213,74,0.25);
  font-family: var(--font-display); font-size: 0.62rem;
  letter-spacing: 0.08em; color: #08d54a;
  margin-left: auto;
}
.pi-live__dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: #08d54a;
  animation: pulseRing 2s ease-in-out infinite;
}

/* Metric value */
.pi-value-wrap { display: flex; align-items: baseline; }
.pi-value-wrap--hero { margin: 0.25rem 0; }
.pi-value {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(2.4rem,4.5vw,3.4rem);
  line-height: 1;
  color: var(--arctic-powder);
  letter-spacing: -0.03em;
  /* Subtle gradient on value text */
  background: linear-gradient(135deg, var(--arctic-powder) 60%, rgba(255,200,1,0.8) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.pi-value__sub {
  font-size: 0.45em;
  font-weight: 500;
  margin-left: 0.15em;
  opacity: 0.7;
  -webkit-text-fill-color: var(--mystic-mint);
}

/* Body */
.pi-card__body { display: flex; flex-direction: column; gap: 0.35rem; margin-top: auto; }
.pi-label {
  font-family: var(--font-display); font-weight: 600;
  font-size: 0.92rem; color: var(--arctic-powder); line-height: 1.3;
}
.pi-desc {
  font-size: 0.82rem; line-height: 1.65;
  color: var(--mystic-mint); opacity: 0.65;
}

/* Footnote */
.pi-footnote {
  display: flex; align-items: center; gap: 0.4rem; justify-content: center;
  margin-top: 2.5rem;
  font-size: 0.75rem; color: var(--mystic-mint); opacity: 0.4;
  font-family: var(--font-sans);
}

/* Responsive */
@media (max-width: 1023px) {
  .pi-grid { grid-template-columns: repeat(2, 1fr); }
  .pi-card--hero { grid-column: 1 / 3; }
  .pi-card--banner { grid-column: 1 / 3; }
}
@media (max-width: 640px) {
  .pi-grid { grid-template-columns: 1fr; }
  .pi-card--hero   { grid-column: 1; }
  .pi-card--banner { grid-column: 1; }
  .pi-card--banner .pi-card__inner { flex-direction: column; }
  .pi-value { -webkit-text-fill-color: var(--arctic-powder); background: none; }
}
`;
