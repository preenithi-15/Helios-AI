"use client";

import Icon from "@/components/ui/Icon";

const STATS = [
  { value: "340%", label: "Faster Pipelines", color: "var(--forsythia)" },
  { value: "99.99%", label: "Uptime SLA", color: "var(--deep-saffron)" },
  { value: "2M+", label: "Pipelines Automated", color: "var(--mystic-mint)" },
];

export default function Hero() {
  return (
    <>
      {/* ── Scoped styles for hover/animation ───────────── */}
      <style>{`
        .hero-cta-primary {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.9rem 2.1rem;
          border-radius: 8px;
          background-color: var(--forsythia);
          color: var(--oceanic-noir);
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 1rem;
          letter-spacing: 0.01em;
          text-decoration: none;
          cursor: pointer;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
          box-shadow: 0 4px 24px rgba(255,200,1,0.32);
          will-change: transform;
        }
        .hero-cta-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 36px rgba(255,200,1,0.52);
        }
        .hero-cta-primary:active { transform: translateY(0); }

        .hero-cta-primary .shimmer {
          position: absolute;
          inset: 0;
          background: linear-gradient(105deg, transparent 38%, rgba(255,255,255,0.38) 50%, transparent 62%);
          animation: shimmer 2.8s linear infinite;
          pointer-events: none;
        }

        .hero-cta-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.9rem 2.1rem;
          border-radius: 8px;
          background-color: transparent;
          color: var(--arctic-powder);
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: 1rem;
          text-decoration: none;
          border: 1px solid rgba(241,246,244,0.22);
          cursor: pointer;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          transition: border-color 0.22s ease, background-color 0.22s ease, transform 0.22s ease;
          will-change: transform;
        }
        .hero-cta-secondary:hover {
          border-color: rgba(255,200,1,0.5);
          background-color: rgba(255,200,1,0.08);
          transform: translateY(-3px);
        }
        .hero-cta-secondary:active { transform: translateY(0); }

        .scroll-indicator {
          position: absolute;
          bottom: 2.5rem;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.35rem;
          color: var(--mystic-mint);
          opacity: 0.5;
          text-decoration: none;
          transition: opacity 0.2s ease;
          animation: fadeInUp 1s ease-out 1.2s both;
        }
        .scroll-indicator:hover { opacity: 1; }
        .scroll-indicator .bounce {
          animation: scrollBounce 1.6s ease-in-out infinite;
          display: flex;
        }

        /* Staggered reveal */
        .hero-badge   { animation: fadeInDown 0.7s ease-out 0.1s both; }
        .hero-h1      { animation: fadeInUp   0.9s ease-out 0.25s both; }
        .hero-sub     { animation: fadeInUp   0.9s ease-out 0.45s both; }
        .hero-ctas    { animation: fadeInUp   0.9s ease-out 0.62s both; }
        .hero-stats   { animation: fadeInUp   0.9s ease-out 0.8s  both; }

        @media (max-width: 640px) {
          .hero-h1 { font-size: clamp(2.2rem, 11vw, 3rem) !important; }
          .hero-cta-primary,
          .hero-cta-secondary { width: 100%; justify-content: center; }
          .hero-ctas { flex-direction: column; width: 100%; max-width: 320px; }
        }
      `}</style>

      <section
        id="hero"
        aria-labelledby="hero-heading"
        style={{
          position: "relative",
          minHeight: "100svh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
          backgroundColor: "transparent",
        }}
      >

        {/* Radial vignette */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 75% 65% at 50% 50%, transparent 20%, rgba(23,43,54,0.6) 65%, var(--oceanic-noir) 100%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        {/* Subtle grid */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(217,232,226,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(217,232,226,0.035) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        {/* ── Content ─────────────────────────────────────── */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            width: "100%",
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 clamp(1.25rem, 5vw, 3rem)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "clamp(1.5rem, 3vw, 2.25rem)",
          }}
        >
          {/* H1 */}
          <h1
            id="hero-heading"
            className="hero-h1"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(2.8rem, 7.5vw, 6.8rem)",
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
              color: "var(--arctic-powder)",
              maxWidth: "14ch",
            }}
          >
            Automate Your{" "}
            <span
              style={{
                background:
                  "linear-gradient(125deg, var(--forsythia) 0%, var(--deep-saffron) 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Data.
            </span>
            <br />
            Amplify Your{" "}
            <span
              style={{
                background:
                  "linear-gradient(125deg, var(--deep-saffron) 10%, var(--forsythia) 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Impact.
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="hero-sub"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(1rem, 1.8vw, 1.22rem)",
              lineHeight: 1.72,
              color: "var(--mystic-mint)",
              maxWidth: "52ch",
              opacity: 0.88,
            }}
          >
            Connect every source. Orchestrate every workflow.
            <br />
            Scale without limits — powered by{" "}
            <strong style={{ color: "var(--arctic-powder)", fontWeight: 600 }}>
              Helios AI
            </strong>
            .
          </p>

          {/* CTAs */}
          <div
            className="hero-ctas"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              justifyContent: "center",
            }}
          >
            <button
              id="cta-primary"
              className="hero-cta-primary"
              onClick={(e) => {
                e.preventDefault();
                const target = document.getElementById("pricing");
                if (target) {
                  target.scrollIntoView({ behavior: "smooth" });
                  target.setAttribute("tabindex", "-1");
                  target.focus({ preventScroll: true });
                }
              }}
              style={{ cursor: "pointer" }}
            >
              <span className="shimmer" aria-hidden="true" />
              Start Automating Free
              <Icon name="chevron-right" size={18} aria-hidden="true" />
            </button>

            <button
              id="cta-secondary"
              className="hero-cta-secondary"
              onClick={(e) => {
                e.preventDefault();
                window.dispatchEvent(new Event("open-demo-modal"));
              }}
              style={{ cursor: "pointer" }}
            >
              <span aria-hidden="true" style={{ fontSize: "0.82em", marginRight: "0.4rem" }}>▶</span>
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <dl
            className="hero-stats"
            aria-label="Platform metrics"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "clamp(1.5rem, 4vw, 4rem)",
              marginTop: "0.25rem",
            }}
          >
            {STATS.map(({ value, label, color }) => (
              <div
                key={label}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.18rem" }}
              >
                <dt
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "clamp(1.5rem, 3vw, 2.1rem)",
                    color,
                    lineHeight: 1,
                  }}
                >
                  {value}
                </dt>
                <dd
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.74rem",
                    color: "var(--mystic-mint)",
                    opacity: 0.65,
                    letterSpacing: "0.07em",
                    textTransform: "uppercase",
                  }}
                >
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Scroll indicator */}
        <a href="#features" id="scroll-indicator" className="scroll-indicator" aria-label="Scroll to features">
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.62rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            scroll
          </span>
          <span className="bounce">
            <Icon name="chevron-down" size={20} aria-hidden="true" />
          </span>
        </a>

        {/* JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Helios AI",
              applicationCategory: "BusinessApplication",
              description:
                "Next-generation AI data automation platform. Connect every source, orchestrate every workflow.",
              operatingSystem: "Web",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            }),
          }}
        />
      </section>
    </>
  );
}
