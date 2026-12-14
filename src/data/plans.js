/**
 * Display mirror of the My-Kodular premium catalog.
 *
 * Source of truth: My-Kodular/src/lib/premium/plans.ts and
 * My-Kodular/src/lib/premium/tier-config.ts. Keep these values in sync
 * manually. The yearly totals are the configured Stripe charges, not
 * 12x the monthly headline. Do not derive them. `messages` is the
 * optimistic (chat-only) AI message estimate My-Kodular publishes per plan.
 * `features` mirrors tier-config's boolean gates; the comparison table rows
 * mirror My-Kodular's FEATURE_GROUPS (pricing-table.tsx) in label and order.
 */

/**
 * @typedef {Object} PlanPrice
 * @property {string} monthly
 * @property {string} yearlyPerMonth
 * @property {string|null} yearlyTotal
 * @property {string|null} yearlyHook
 */

/**
 * @typedef {Object} PlanLimits
 * @property {string} projects
 * @property {string} assets
 * @property {string} extensions
 */

/**
 * @typedef {Object} PlanFeatures
 * @property {boolean} hideAds
 * @property {boolean} monetizationComponents
 * @property {boolean} monetizationExtensions
 * @property {boolean} planMode
 * @property {boolean} topUps
 */

/**
 * @typedef {Object} Plan
 * @property {string} key
 * @property {string} label
 * @property {number} credits
 * @property {PlanPrice} price
 * @property {PlanLimits} limits
 * @property {PlanFeatures} features
 * @property {string} backups
 * @property {string|null} badge
 */

/** @type {Plan} */
export const FREE = {
  key: "free",
  label: "Free",
  credits: 100,
  messages: "35",
  price: {
    monthly: "0",
    yearlyPerMonth: "0",
    yearlyTotal: null,
    yearlyHook: null,
  },
  limits: {
    projects: "10",
    assets: "10MB",
    extensions: "5",
  },
  features: {
    hideAds: false,
    monetizationComponents: false,
    monetizationExtensions: false,
    planMode: false,
    topUps: false,
  },
  backups: "every 24h, kept 7 days",
  badge: null,
};

/** @type {Plan} */
export const PRO = {
  key: "pro",
  label: "Pro",
  credits: 500,
  messages: "160",
  price: {
    monthly: "4.99",
    yearlyPerMonth: "3.99",
    yearlyTotal: "47.88",
    yearlyHook: "20% off",
  },
  limits: {
    projects: "Unlimited",
    assets: "Unlimited",
    extensions: "Unlimited",
  },
  features: {
    hideAds: true,
    monetizationComponents: false,
    monetizationExtensions: false,
    planMode: false,
    topUps: true,
  },
  backups: "every 24h, kept 30 days",
  badge: null,
};

/** @type {ReadonlyArray<Plan>} */
export const MAX_VARIANTS = [
  {
    key: "max",
    label: "Max",
    credits: 2000,
    messages: "640",
    price: {
      monthly: "11.99",
      yearlyPerMonth: "9.99",
      yearlyTotal: "119.88",
      yearlyHook: "17% off",
    },
    limits: {
      projects: "Unlimited",
      assets: "Unlimited",
      extensions: "Unlimited",
    },
    features: {
      hideAds: true,
      monetizationComponents: true,
      monetizationExtensions: true,
      planMode: true,
      topUps: true,
    },
    backups: "every 1h, kept 30 days",
    badge: null,
  },
  {
    key: "max5k",
    label: "Max",
    credits: 5000,
    messages: "1,600",
    price: {
      monthly: "26.99",
      yearlyPerMonth: "22.49",
      yearlyTotal: "269.90",
      yearlyHook: "10% off per credit",
    },
    limits: {
      projects: "Unlimited",
      assets: "Unlimited",
      extensions: "Unlimited",
    },
    features: {
      hideAds: true,
      monetizationComponents: true,
      monetizationExtensions: true,
      planMode: true,
      topUps: true,
    },
    backups: "every 1h, kept 30 days",
    badge: "-10% off",
  },
  {
    key: "max10k",
    label: "Max",
    credits: 10000,
    messages: "3,200",
    price: {
      monthly: "47.99",
      yearlyPerMonth: "39.99",
      yearlyTotal: "479.90",
      yearlyHook: "20% off per credit",
    },
    limits: {
      projects: "Unlimited",
      assets: "Unlimited",
      extensions: "Unlimited",
    },
    features: {
      hideAds: true,
      monetizationComponents: true,
      monetizationExtensions: true,
      planMode: true,
      topUps: true,
    },
    backups: "every 1h, kept 30 days",
    badge: "-20% off",
  },
];

/** @type {ReadonlyArray<{ credits: number; price: string }>} */
export const TOPUP_PACKS = [
  { credits: 500, price: "5.99" },
  { credits: 1000, price: "9.99" },
  { credits: 2500, price: "19.99" },
  { credits: 5000, price: "34.99" },
];

export const PRICING_HREF = "https://my.kodular.io/premium";

// My-Kodular deep links: ?plan=<tier>[-<cycle>] opens that plan's checkout
// dialog (see My-Kodular src/lib/premium/plan-link.ts). Links that follow a
// billing toggle carry both data attributes so client JS can keep the cycle
// in sync with the visible prices; the static href defaults to yearly. The
// bare premium page carries the top-up section for paid tiers.
export function planHref(tierKey, cycle = "yearly") {
  return `${PRICING_HREF}?plan=${tierKey}-${cycle}`;
}
