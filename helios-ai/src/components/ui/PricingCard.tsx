"use client";

import React from "react";
import Icon from "@/components/ui/Icon";
import type { ComputedPlan } from "@/hooks/usePricing";

interface PricingCardProps {
  plan:    ComputedPlan;
  index:   number;
}

// React.memo: card only re-renders when its own plan prop reference changes.
// useMemo in usePricing produces a new plan object only when billing/currency change,
// so ALL cards re-render together on toggle — but ONLY pricing cards, never siblings.
const PricingCard = React.memo(function PricingCard({ plan, index }: PricingCardProps) {
  const delay = `${index * 0.08}s`;

  return (
    <article
      className={`pc${plan.highlight ? " pc--highlight" : ""}`}
      style={{ animationDelay: delay }}
      aria-label={`${plan.name} plan`}
    >
      {plan.badge && (
        <div className="pc__badge" aria-label={plan.badge}>
          <Icon name="arrow-trending-up" size={11} aria-hidden="true" />
          {plan.badge}
        </div>
      )}

      {/* Header */}
      <div className="pc__header">
        <div className="pc__icon-wrap">
          <Icon name={plan.icon} size={20} aria-hidden="true" />
        </div>
        <div>
          <h3 className="pc__name">{plan.name}</h3>
          <p className="pc__desc">{plan.description}</p>
        </div>
      </div>

      {/* Price */}
      <div className="pc__price-block">
        <div className="pc__price">
          <span className="pc__amount">{plan.displayPrice}</span>
          <span className="pc__period">{plan.perLabel}</span>
        </div>
        {plan.savings && (
          <div className="pc__savings">
            <Icon name="arrow-trending-up" size={11} aria-hidden="true" />
            {plan.savings}
          </div>
        )}
      </div>

      {/* Metadata chips */}
      <div className="pc__chips">
        <span className="pc__chip">
          <Icon name="cube-16-solid" size={11} aria-hidden="true" />
          {plan.seats}
        </span>
        <span className="pc__chip">
          <Icon name="cog-8-tooth" size={11} aria-hidden="true" />
          {plan.usage}
        </span>
      </div>

      {/* Divider */}
      <div className="pc__divider" aria-hidden="true" />

      {/* Features */}
      <ul className="pc__features" aria-label={`${plan.name} features`}>
        {plan.features.map((f) => (
          <li key={f} className="pc__feature">
            <span className="pc__check" aria-hidden="true">✓</span>
            {f}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        onClick={(e) => {
          e.preventDefault();
          const targetTab = plan.id === "enterprise" ? "sales" : "demo";
          window.dispatchEvent(new CustomEvent("set-contact-tab", { detail: targetTab }));
          const target = document.getElementById("contact");
          if (target) {
            target.scrollIntoView({ behavior: "smooth" });
            target.setAttribute("tabindex", "-1");
            target.focus({ preventScroll: true });
          }
        }}
        id={`pricing-cta-${plan.id}`}
        className={`pc__cta${plan.highlight ? " pc__cta--primary" : " pc__cta--ghost"}`}
        style={{ cursor: "pointer", width: "100%", border: plan.highlight ? "none" : undefined }}
      >
        {plan.cta}
        <Icon name="chevron-right" size={15} aria-hidden="true" />
      </button>
    </article>
  );
});

export default PricingCard;
