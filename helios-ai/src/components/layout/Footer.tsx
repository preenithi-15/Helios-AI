"use client";
import { useState } from "react";
import Icon from "@/components/ui/Icon";

const NAV = [
  { heading: "Product",   links: ["Features","Pricing","Integrations","Security","Changelog"] },
  { heading: "Company",   links: ["About","Blog","Careers","Press","Partners"] },
  { heading: "Resources", links: ["Documentation","API Reference","Status Page","Community","SDK"] },
  { heading: "Legal",     links: ["Privacy Policy","Terms of Service","Cookie Policy","DPA"] },
];

const YEAR = 2025; // Static — update annually. Avoids SSR/client hydration mismatch.

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent,  setSent]  = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSent(true); setEmail(""); }
  };

  return (
    <>
      <style>{CSS}</style>

      {/* ── Pre-footer CTA Band ── */}
      <section className="ft-cta-band" aria-label="Get started with Helios AI">
        <div className="ft-cta-band__inner">
          <div className="ft-cta-band__glow" aria-hidden="true" />
          <div className="ft-cta-band__content">
            <h2 className="ft-cta-band__title">
              Ready to automate{" "}
              <span className="section-title-accent">everything?</span>
            </h2>
            <p className="ft-cta-band__sub">
              Join 2,000+ data teams already running on Helios AI. No credit card. 14-day trial.
            </p>
            <div className="ft-cta-band__actions">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById("pricing");
                  if (target) {
                    target.scrollIntoView({ behavior: "smooth" });
                    target.setAttribute("tabindex", "-1");
                    target.focus({ preventScroll: true });
                  }
                }}
                className="ft-cta-btn ft-cta-btn--primary"
                style={{ cursor: "pointer" }}
              >
                Start for free
                <Icon name="arrow-trending-up" size={16} aria-hidden="true" />
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  window.dispatchEvent(new CustomEvent("set-contact-tab", { detail: "demo" }));
                  const target = document.getElementById("contact");
                  if (target) {
                    target.scrollIntoView({ behavior: "smooth" });
                    target.setAttribute("tabindex", "-1");
                    target.focus({ preventScroll: true });
                  }
                }}
                className="ft-cta-btn ft-cta-btn--ghost"
                style={{ cursor: "pointer" }}
              >
                Book a demo
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer id="footer" role="contentinfo" className="ft-footer">
        <div className="ft-separator" aria-hidden="true" />

        <div className="ft-container">
          {/* Brand + newsletter */}
          <div className="ft-brand-col">
            <div className="ft-logo">
              <Icon name="cube-16-solid" size={20} aria-hidden="true" />
              <span>Helios AI</span>
            </div>
            <p className="ft-tagline">
              The AI data automation platform for modern data teams.
              Connect, orchestrate, and scale — without limits.
            </p>

            <form className="ft-form" onSubmit={handleSubmit} aria-label="Newsletter signup">
              <label htmlFor="ft-email" className="ft-form__label">
                Stay in the loop
              </label>
              {sent ? (
                <p className="ft-form__success" role="status">
                  <Icon name="arrow-trending-up" size={14} aria-hidden="true" />
                  You&rsquo;re on the list. We&rsquo;ll be in touch.
                </p>
              ) : (
                <div className="ft-form__row">
                  <div className="ft-input-wrap">
                    <Icon name="link" size={13} className="ft-input-icon" aria-hidden="true" />
                    <input
                      id="ft-email"
                      type="email"
                      placeholder="you@company.com"
                      className="ft-input"
                      aria-label="Email address for newsletter"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="ft-submit" aria-label="Subscribe to newsletter">
                    <Icon name="arrow-path" size={15} aria-hidden="true" />
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Nav columns */}
          <nav className="ft-nav" aria-label="Footer navigation">
            {NAV.map((col) => (
              <div key={col.heading} className="ft-nav-col">
                <p className="ft-nav-heading">{col.heading}</p>
                <ul className="ft-nav-list" role="list">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="ft-nav-link">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="ft-bottom">
          <div className="ft-bottom__inner">
            <p className="ft-copy">
              &copy; {YEAR} Helios AI, Inc. All rights reserved.
            </p>
            <div className="ft-social" aria-label="Social media links">
              {["Twitter / X","LinkedIn","GitHub","Discord"].map((s) => (
                <a key={s} href="#" className="ft-social-link" aria-label={`Helios AI on ${s}`}>
                  <Icon name="link-solid" size={13} aria-hidden="true" />
                  <span>{s}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

const CSS = `
/* Pre-footer CTA band */
.ft-cta-band {
  position: relative; overflow: hidden;
  background: linear-gradient(135deg, rgba(17,76,90,0.6) 0%, rgba(23,43,54,0.9) 100%);
  border-top: 1px solid rgba(255,200,1,0.12);
  border-bottom: 1px solid rgba(217,232,226,0.06);
}
.ft-cta-band__inner { max-width: 1280px; margin: 0 auto; padding: clamp(4rem,8vw,6rem) clamp(1.25rem,5vw,3rem); }
.ft-cta-band__glow {
  position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(ellipse 60% 80% at 50% 50%, rgba(255,200,1,0.08) 0%, transparent 70%);
}
.ft-cta-band__content { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 1.25rem; }
.ft-cta-band__title { font-family: var(--font-display); font-weight: 700; font-size: clamp(2rem,4vw,3.2rem); line-height: 1.1; letter-spacing: -.02em; color: var(--arctic-powder); }
.ft-cta-band__sub { font-size: 1.05rem; color: var(--mystic-mint); opacity: .72; max-width: 52ch; }
.ft-cta-band__actions { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; }
.ft-cta-btn {
  display: inline-flex; align-items: center; gap: .5rem;
  padding: .875rem 2rem; border-radius: 8px;
  font-family: var(--font-sans); font-weight: 700; font-size: 1rem;
  text-decoration: none; cursor: pointer;
  transition: transform 180ms ease, box-shadow 180ms ease;
}
.ft-cta-btn--primary {
  background: var(--forsythia); color: var(--oceanic-noir);
  box-shadow: 0 4px 24px rgba(255,200,1,0.3);
}
.ft-cta-btn--primary:hover { transform: translateY(-2px); box-shadow: 0 8px 36px rgba(255,200,1,0.5); }
.ft-cta-btn--ghost {
  background: transparent; color: var(--arctic-powder);
  border: 1px solid rgba(241,246,244,.22);
  backdrop-filter: blur(8px);
}
.ft-cta-btn--ghost:hover { border-color: rgba(255,200,1,.4); background: rgba(255,200,1,.07); transform: translateY(-2px); }
@media(max-width:480px) { .ft-cta-btn { width: 100%; justify-content: center; } .ft-cta-band__actions { flex-direction: column; width: 100%; max-width: 300px; } }

/* Footer */
.ft-footer { background: rgba(10,20,26,1); border-top: 1px solid rgba(217,232,226,.06); }
.ft-separator { height: 1px; background: linear-gradient(90deg, transparent, rgba(255,200,1,.18), transparent); }
.ft-container {
  max-width: 1280px; margin: 0 auto;
  padding: 4rem clamp(1.25rem,5vw,3rem) 3rem;
  display: grid; grid-template-columns: 1fr 2fr; gap: clamp(3rem,6vw,6rem);
}
@media(max-width:1023px) { .ft-container { grid-template-columns: 1fr; } }

.ft-brand-col { display: flex; flex-direction: column; gap: 1.25rem; }
.ft-logo { display: inline-flex; align-items: center; gap: .6rem; font-family: var(--font-display); font-weight: 700; font-size: 1.2rem; color: var(--forsythia); }
.ft-tagline { font-size: .88rem; line-height: 1.65; color: var(--mystic-mint); opacity: .58; max-width: 32ch; }

.ft-form { display: flex; flex-direction: column; gap: .65rem; max-width: 320px; }
.ft-form__label { font-family: var(--font-display); font-size: .72rem; letter-spacing: .08em; text-transform: uppercase; color: var(--mystic-mint); opacity: .5; }
.ft-form__row { display: flex; gap: .5rem; }
.ft-input-wrap { position: relative; flex: 1; }
.ft-input-icon { position: absolute; left: .75rem; top: 50%; transform: translateY(-50%); color: var(--mystic-mint); opacity: .35; pointer-events: none; }
.ft-input { width: 100%; padding: .68rem .75rem .68rem 2.1rem; background: rgba(17,76,90,.3); border: 1px solid rgba(217,232,226,.1); border-radius: 8px; color: var(--arctic-powder); font-family: var(--font-sans); font-size: .88rem; outline: none; transition: border-color 180ms ease; }
.ft-input::placeholder { color: var(--mystic-mint); opacity: .38; }
.ft-input:focus { border-color: rgba(255,200,1,.45); }
.ft-input:focus-visible { outline: 2px solid rgba(255,200,1,.5); outline-offset: 1px; }
.ft-submit { display: flex; align-items: center; justify-content: center; padding: .68rem .9rem; background: var(--forsythia); border: none; border-radius: 8px; color: var(--oceanic-noir); cursor: pointer; transition: background 180ms ease, transform 180ms ease; }
.ft-submit:hover { background: var(--deep-saffron); transform: scale(1.05); }
.ft-form__success { display: flex; align-items: center; gap: .4rem; font-size: .85rem; color: var(--forsythia); }

.ft-nav { display: grid; grid-template-columns: repeat(4,1fr); gap: 2rem; }
@media(max-width:767px) { .ft-nav { grid-template-columns: repeat(2,1fr); } }
.ft-nav-heading { font-family: var(--font-display); font-size: .68rem; letter-spacing: .1em; text-transform: uppercase; color: var(--mystic-mint); opacity: .4; margin-bottom: .85rem; }
.ft-nav-list { list-style: none; display: flex; flex-direction: column; gap: .55rem; }
.ft-nav-link { font-size: .875rem; color: var(--mystic-mint); opacity: .52; text-decoration: none; transition: opacity 180ms ease, color 180ms ease; }
.ft-nav-link:hover { opacity: 1; color: var(--arctic-powder); }
.ft-nav-link:focus-visible { outline: 2px solid rgba(255,200,1,.5); outline-offset: 2px; border-radius: 2px; }

.ft-bottom { border-top: 1px solid rgba(217,232,226,.05); }
.ft-bottom__inner { max-width: 1280px; margin: 0 auto; padding: 1.5rem clamp(1.25rem,5vw,3rem); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
.ft-copy { font-size: .77rem; color: var(--mystic-mint); opacity: .3; }
.ft-social { display: flex; align-items: center; gap: 1.25rem; flex-wrap: wrap; }
.ft-social-link { display: inline-flex; align-items: center; gap: .3rem; font-size: .75rem; color: var(--mystic-mint); opacity: .38; text-decoration: none; transition: opacity 180ms ease, color 180ms ease; }
.ft-social-link:hover { opacity: 1; color: var(--forsythia); }
`;
