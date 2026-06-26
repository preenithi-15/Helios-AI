"use client";

import { useState, useMemo } from "react";
import {
  PLANS,
  CURRENCIES,
  computePrice,
  formatPrice,
  annualSavings,
  type BillingCycle,
  type CurrencyCode,
} from "@/lib/pricing";

export interface ComputedPlan {
  id:            string;
  name:          string;
  icon:          "cube-16-solid" | "cog-8-tooth" | "link-solid";
  description:   string;
  highlight:     boolean;
  badge:         string | null;
  cta:           string;
  ctaHref:       string;
  seats:         string;
  usage:         string;
  features:      string[];
  // Computed
  displayPrice:  string;   // e.g. "₹2,490"
  perLabel:      string;   // "/ month" or "/ month, billed annually"
  savings:       string | null;  // e.g. "Save ₹4,788/yr" — only when annual
}

export function usePricing() {
  const [billing,  setBilling]  = useState<BillingCycle>("monthly");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  // useMemo: only recomputes when billing or currency changes.
  // PricingCard receives stable object refs when nothing changed → React.memo bails out.
  const computedPlans = useMemo<ComputedPlan[]>(
    () =>
      PLANS.map((plan) => ({
        ...plan,
        displayPrice: formatPrice(computePrice(plan.basePriceUSD, billing, currency), currency),
        perLabel:
          billing === "annual"
            ? "/ mo, billed annually"
            : "/ month",
        savings:
          billing === "annual"
            ? `Save ${annualSavings(plan.basePriceUSD, currency)} / yr`
            : null,
      })),
    [billing, currency]
  );

  const currencyOptions = Object.entries(CURRENCIES).map(([code, cfg]) => ({
    code: code as CurrencyCode,
    label: `${cfg.symbol} ${cfg.label}`,
  }));

  return {
    billing,
    setBilling,
    currency,
    setCurrency,
    computedPlans,
    currencyOptions,
  };
}
