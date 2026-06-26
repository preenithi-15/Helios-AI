"use client";

import { usePricing } from "@/hooks/usePricing";
import PricingCard from "@/components/ui/PricingCard";
import Icon from "@/components/ui/Icon";
import type { BillingCycle, CurrencyCode } from "@/lib/pricing";

export default function Pricing() {
  const { billing, setBilling, currency, setCurrency, computedPlans, currencyOptions } =
    usePricing();

  return (
    <>
      <style>{CSS}</style>
      <section id="pricing" aria-labelledby="pricing-heading" className="pricing-section">
        {/* Ambient glow */}
        <div className="pricing-glow" aria-hidden="true" />

        <div className="pricing-container">
          {/* ── Section header ── */}
          <div className="pricing-header">
            <div className="pricing-eyebrow">
              <Icon name="chart-pie" size={13} aria-hidden="true" />
              TRANSPARENT PRICING
            </div>
            <h2 id="pricing-heading" className="pricing-title">
              Plans that scale{" "}
              <span className="pricing-title-accent">with you</span>
            </h2>
            <p className="pricing-subtitle">
              No hidden fees. Cancel anytime. Start free for 14 days.
            </p>
          </div>

          {/* ── Controls row ── */}
          <div className="pricing-controls" role="group" aria-label="Pricing controls">

            {/* Billing toggle */}
            <div className="billing-toggle" role="radiogroup" aria-label="Billing cycle">
              {(["monthly", "annual"] as BillingCycle[]).map((cycle) => (
                <button
                  key={cycle}
                  role="radio"
                  aria-checked={billing === cycle}
                  className={`billing-btn${billing === cycle ? " billing-btn--active" : ""}`}
                  onClick={() => setBilling(cycle)}
                >
                  {cycle === "monthly" ? "Monthly" : "Annual"}
                  {cycle === "annual" && (
                    <span className="billing-discount">−20%</span>
                  )}
                </button>
              ))}
              {/* Sliding pill */}
              <div
                className="billing-pill"
                aria-hidden="true"
                style={{ transform: billing === "annual" ? "translateX(100%)" : "translateX(0)" }}
              />
            </div>

            {/* Currency selector */}
            <div className="currency-wrap">
              <label htmlFor="currency-select" className="currency-label">
                <Icon name="link" size={13} aria-hidden="true" />
              </label>
              <select
                id="currency-select"
                className="currency-select"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                aria-label="Select currency"
              >
                {currencyOptions.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <Icon name="chevron-down" size={14} className="currency-chevron" aria-hidden="true" />
            </div>
          </div>

          {/* Annual savings notice */}
          {billing === "annual" && (
            <p className="annual-notice" role="status" aria-live="polite">
              <Icon name="arrow-trending-up" size={14} aria-hidden="true" />
              You save up to 20% with annual billing
            </p>
          )}

          {/* ── Cards grid ── */}
          <div className="pricing-grid">
            {computedPlans.map((plan, i) => (
              <PricingCard key={plan.id} plan={plan} index={i} />
            ))}
          </div>

          {/* Footer note */}
          <p className="pricing-note">
            All plans include a 14-day free trial · No credit card required ·{" "}
            <a href="#faq" className="pricing-note__link">See full FAQ</a>
          </p>
        </div>
      </section>
    </>
  );
}

/* ─── Scoped CSS ─────────────────────────────────────── */
const CSS = `
.pricing-section {
  position: relative;
  padding: clamp(5rem, 10vw, 8rem) 0;
  background-color: transparent;
  overflow: hidden;
}
.pricing-glow {
  position: absolute;
  bottom: -80px; left: 50%;
  transform: translateX(-50%);
  width: 700px; height: 500px;
  background: radial-gradient(ellipse, rgba(255,153,50,0.06) 0%, transparent 65%);
  pointer-events: none;
}
.pricing-container {
  width: 100%; max-width: 1280px;
  margin: 0 auto;
  padding: 0 clamp(1.25rem, 5vw, 3rem);
}

/* ── Header ── */
.pricing-header {
  display: flex; flex-direction: column;
  align-items: center; text-align: center;
  gap: 1rem;
  margin-bottom: 3rem;
  animation: fadeInUp 0.8s ease-out both;
}
.pricing-eyebrow {
  display: inline-flex; align-items: center; gap: 0.4rem;
  padding: 0.35rem 0.9rem; border-radius: 999px;
  border: 1px solid rgba(217,232,226,0.15);
  background: rgba(17,76,90,0.35);
  font-family: var(--font-display); font-size: 0.68rem;
  letter-spacing: 0.1em; color: var(--mystic-mint);
}
.pricing-title {
  font-family: var(--font-display); font-weight: 700;
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  line-height: 1.1; letter-spacing: -0.02em;
  color: var(--arctic-powder);
}
.pricing-title-accent {
  background: linear-gradient(125deg, var(--forsythia), var(--deep-saffron));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
}
.pricing-subtitle {
  font-size: 1.05rem; color: var(--mystic-mint); opacity: 0.72;
}

/* ── Controls ── */
.pricing-controls {
  display: flex; align-items: center;
  justify-content: center; flex-wrap: wrap;
  gap: 1.25rem;
  margin-bottom: 1.5rem;
  animation: fadeInUp 0.8s ease-out 0.1s both;
}

/* Billing toggle */
.billing-toggle {
  position: relative;
  display: flex;
  background: rgba(17,76,90,0.35);
  border: 1px solid rgba(217,232,226,0.1);
  border-radius: 10px;
  padding: 4px;
  gap: 0;
}
.billing-btn {
  position: relative; z-index: 1;
  display: inline-flex; align-items: center; gap: 0.4rem;
  padding: 0.5rem 1.15rem;
  border-radius: 7px;
  border: none; background: transparent; cursor: pointer;
  font-family: var(--font-sans); font-size: 0.88rem; font-weight: 600;
  color: var(--mystic-mint);
  transition: color 250ms ease;
  white-space: nowrap;
}
.billing-btn--active { color: var(--oceanic-noir); }
.billing-pill {
  position: absolute;
  top: 4px; left: 4px;
  width: calc(50% - 4px); height: calc(100% - 8px);
  background: var(--forsythia);
  border-radius: 7px;
  transition: transform 280ms cubic-bezier(0.4,0,0.2,1);
  pointer-events: none;
}
.billing-discount {
  display: inline-block;
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  background: rgba(255,153,50,0.2);
  font-size: 0.7rem;
  color: var(--deep-saffron);
  font-weight: 700;
}
.billing-btn--active .billing-discount {
  background: rgba(23,43,54,0.25);
  color: var(--oceanic-noir);
}

/* Currency select */
.currency-wrap {
  position: relative;
  display: flex; align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 0.85rem;
  background: rgba(17,76,90,0.35);
  border: 1px solid rgba(217,232,226,0.1);
  border-radius: 10px;
}
.currency-label { color: var(--mystic-mint); display: flex; }
.currency-select {
  background: transparent; border: none; outline: none;
  color: var(--arctic-powder);
  font-family: var(--font-sans); font-size: 0.88rem; font-weight: 600;
  cursor: pointer;
  appearance: none; -webkit-appearance: none;
  padding-right: 1.2rem;
}
.currency-select option { background: var(--nocturnal-expedition); color: var(--arctic-powder); }
.currency-chevron {
  position: absolute; right: 0.6rem;
  color: var(--mystic-mint); pointer-events: none;
}

/* Annual notice */
.annual-notice {
  display: flex; align-items: center; justify-content: center; gap: 0.4rem;
  margin-bottom: 1.5rem;
  font-size: 0.82rem; color: var(--forsythia);
  animation: fadeInDown 0.3s ease-out both;
}

/* ── Grid ── */
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  align-items: start;
}
@media (max-width: 1023px) { .pricing-grid { grid-template-columns: 1fr; max-width: 460px; margin: 0 auto; } }
@media (min-width: 640px) and (max-width: 1023px) { .pricing-grid { grid-template-columns: repeat(2, 1fr); max-width: none; } }

/* ── Card ── */
.pc {
  position: relative;
  display: flex; flex-direction: column; gap: 1.1rem;
  padding: 1.75rem;
  border-radius: 16px;
  border: 1px solid rgba(217,232,226,0.08);
  background: rgba(17,76,90,0.18);
  backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
  transition: border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease;
  animation: fadeInUp 0.7s ease-out both;
}
.pc:hover {
  border-color: rgba(217,232,226,0.2);
  box-shadow: 0 12px 48px rgba(0,0,0,0.3);
  transform: translateY(-4px);
}
.pc--highlight {
  border-color: rgba(255,200,1,0.35) !important;
  background: rgba(255,200,1,0.05) !important;
  box-shadow: 0 0 0 1px rgba(255,200,1,0.15), 0 8px 40px rgba(255,200,1,0.1);
}
.pc--highlight:hover {
  box-shadow: 0 0 0 1px rgba(255,200,1,0.25), 0 16px 56px rgba(255,200,1,0.15) !important;
  transform: translateY(-6px);
}

.pc__badge {
  position: absolute; top: -12px; left: 50%; transform: translateX(-50%);
  display: inline-flex; align-items: center; gap: 0.3rem;
  padding: 0.3rem 0.85rem; border-radius: 999px;
  background: var(--forsythia); color: var(--oceanic-noir);
  font-family: var(--font-display); font-size: 0.68rem;
  font-weight: 700; letter-spacing: 0.08em; white-space: nowrap;
}

.pc__header { display: flex; align-items: flex-start; gap: 0.85rem; }
.pc__icon-wrap {
  display: flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: 9px;
  background: rgba(17,76,90,0.7);
  border: 1px solid rgba(217,232,226,0.12);
  color: var(--forsythia); flex-shrink: 0;
}
.pc--highlight .pc__icon-wrap { background: rgba(255,200,1,0.15); }
.pc__name {
  font-family: var(--font-display); font-weight: 700;
  font-size: 1.15rem; color: var(--arctic-powder); margin: 0;
}
.pc__desc { font-size: 0.8rem; color: var(--mystic-mint); opacity: 0.7; line-height: 1.5; margin: 0.15rem 0 0; }

.pc__price-block { display: flex; flex-direction: column; gap: 0.3rem; }
.pc__price { display: flex; align-items: baseline; gap: 0.35rem; }
.pc__amount {
  font-family: var(--font-display); font-weight: 700;
  font-size: clamp(2rem, 4vw, 2.5rem);
  color: var(--arctic-powder); line-height: 1;
  transition: all 250ms ease;
}
.pc__period { font-size: 0.78rem; color: var(--mystic-mint); opacity: 0.65; }
.pc__savings {
  display: inline-flex; align-items: center; gap: 0.25rem;
  font-size: 0.75rem; color: var(--forsythia); font-weight: 600;
}

.pc__chips {
  display: flex; flex-wrap: wrap; gap: 0.5rem;
}
.pc__chip {
  display: inline-flex; align-items: center; gap: 0.3rem;
  padding: 0.25rem 0.6rem; border-radius: 6px;
  background: rgba(17,76,90,0.5);
  border: 1px solid rgba(217,232,226,0.1);
  font-size: 0.72rem; color: var(--mystic-mint);
}

.pc__divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(217,232,226,0.12), transparent);
}

.pc__features { list-style: none; display: flex; flex-direction: column; gap: 0.6rem; flex: 1; }
.pc__feature {
  display: flex; align-items: flex-start; gap: 0.6rem;
  font-size: 0.855rem; color: var(--mystic-mint); opacity: 0.85; line-height: 1.4;
}
.pc__check {
  color: var(--forsythia); font-size: 0.8rem;
  flex-shrink: 0; margin-top: 0.05rem; font-weight: 700;
}

.pc__cta {
  display: flex; align-items: center; justify-content: center; gap: 0.4rem;
  padding: 0.8rem 1.5rem; border-radius: 8px;
  font-family: var(--font-sans); font-weight: 700; font-size: 0.9rem;
  text-decoration: none; cursor: pointer;
  transition: transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease;
  margin-top: auto;
}
.pc__cta--primary {
  background: var(--forsythia); color: var(--oceanic-noir);
  box-shadow: 0 4px 20px rgba(255,200,1,0.28);
}
.pc__cta--primary:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(255,200,1,0.45); }
.pc__cta--ghost {
  background: transparent; color: var(--arctic-powder);
  border: 1px solid rgba(241,246,244,0.2);
}
.pc__cta--ghost:hover {
  border-color: rgba(255,200,1,0.4);
  background: rgba(255,200,1,0.06);
  transform: translateY(-2px);
}

/* Footer note */
.pricing-note {
  text-align: center; margin-top: 2.5rem;
  font-size: 0.8rem; color: var(--mystic-mint); opacity: 0.55;
}
.pricing-note__link {
  color: var(--forsythia); text-decoration: underline; text-underline-offset: 3px;
}
.pricing-note__link:hover { opacity: 0.8; }
`;
