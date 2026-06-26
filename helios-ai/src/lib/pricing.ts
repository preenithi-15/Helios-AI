/**
 * Pricing configuration.
 * Single source of truth — no prices exist anywhere else in the codebase.
 *
 * Formula:
 *   displayPrice = basePriceUSD × (1 − annualDiscount?) × currencyMultiplier
 */

export type BillingCycle = "monthly" | "annual";
export type CurrencyCode = "USD" | "INR" | "EUR";

// ── Currency table ──────────────────────────────────────
export const CURRENCIES: Record<
  CurrencyCode,
  { symbol: string; label: string; multiplier: number; locale: string }
> = {
  USD: { symbol: "$",  label: "USD", multiplier: 1,     locale: "en-US" },
  INR: { symbol: "₹", label: "INR", multiplier: 83.5,  locale: "en-IN" },
  EUR: { symbol: "€",  label: "EUR", multiplier: 0.92,  locale: "de-DE" },
};

// ── Discount table ──────────────────────────────────────
export const DISCOUNTS: Record<BillingCycle, number> = {
  monthly: 0,
  annual:  0.20,   // 20% off
};

// ── Plan definitions (USD base prices only) ─────────────
export interface Plan {
  id:          string;
  name:        string;
  icon:        "cube-16-solid" | "cog-8-tooth" | "link-solid";
  basePriceUSD: number;
  description: string;
  highlight:   boolean;
  badge:       string | null;
  cta:         string;
  ctaHref:     string;
  seats:       string;
  usage:       string;
  features:    string[];
}

export const PLANS: Plan[] = [
  {
    id:          "starter",
    name:        "Starter",
    icon:        "cube-16-solid",
    basePriceUSD: 29,
    description: "For individuals and small teams automating their first pipelines.",
    highlight:   false,
    badge:       null,
    cta:         "Start Free Trial",
    ctaHref:     "#starter",
    seats:       "Up to 3 seats",
    usage:       "50K events / mo",
    features: [
      "5 active pipelines",
      "50,000 events per month",
      "3 data source connectors",
      "Email alerts",
      "7-day log retention",
      "Community support",
    ],
  },
  {
    id:          "professional",
    name:        "Professional",
    icon:        "cog-8-tooth",
    basePriceUSD: 79,
    description: "For growing teams that need advanced automation and analytics.",
    highlight:   true,
    badge:       "Most Popular",
    cta:         "Get Started",
    ctaHref:     "#professional",
    seats:       "Up to 15 seats",
    usage:       "500K events / mo",
    features: [
      "Unlimited active pipelines",
      "500,000 events per month",
      "50+ data source connectors",
      "Self-healing & retry logic",
      "Real-time analytics dashboard",
      "90-day log retention",
      "Priority email & chat support",
    ],
  },
  {
    id:          "enterprise",
    name:        "Enterprise",
    icon:        "link-solid",
    basePriceUSD: 249,
    description: "For enterprises with custom scale, compliance, and SLA requirements.",
    highlight:   false,
    badge:       null,
    cta:         "Contact Sales",
    ctaHref:     "#enterprise",
    seats:       "Unlimited seats",
    usage:       "Custom volume",
    features: [
      "Everything in Professional",
      "Unlimited events & connectors",
      "Custom SLA & uptime guarantees",
      "SSO / SAML & audit logs",
      "Dedicated infrastructure",
      "Custom log retention",
      "24/7 dedicated support",
    ],
  },
];

// ── Pure computation functions ──────────────────────────

/** Apply billing discount then currency multiplier. Returns raw number. */
export function computePrice(
  basePriceUSD: number,
  billing: BillingCycle,
  currency: CurrencyCode
): number {
  const discounted = basePriceUSD * (1 - DISCOUNTS[billing]);
  return discounted * CURRENCIES[currency].multiplier;
}

/** Format a raw price number into a display string for the given currency. */
export function formatPrice(amount: number, currency: CurrencyCode): string {
  const { symbol, locale } = CURRENCIES[currency];
  const rounded = Math.round(amount);
  return `${symbol}${rounded.toLocaleString(locale)}`;
}

/** Annual savings vs monthly (per month × 12). */
export function annualSavings(basePriceUSD: number, currency: CurrencyCode): string {
  const monthlyCost = computePrice(basePriceUSD, "monthly", currency) * 12;
  const annualCost  = computePrice(basePriceUSD, "annual",  currency) * 12;
  return formatPrice(monthlyCost - annualCost, currency);
}
