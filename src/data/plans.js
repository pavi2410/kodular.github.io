/**
 * Display mirror of the My-Kodular premium catalog.
 *
 * Source of truth: My-Kodular/src/lib/premium/plans.ts and
 * My-Kodular/src/lib/premium/tier-config.ts. Keep these values in sync
 * manually. The yearly totals are the configured Stripe charges, not
 * 12x the monthly headline — do not derive them.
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
 * @property {string} ads
 * @property {string} backups
 * @property {string} monetization
 * @property {string} monetize
 * @property {string} planMode
 * @property {string} topUps
 */

/**
 * @typedef {Object} Plan
 * @property {string} key
 * @property {string} label
 * @property {number} credits
 * @property {PlanPrice} price
 * @property {PlanLimits} limits
 * @property {PlanFeatures} features
 * @property {string|null} badge
 */

/** @type {Plan} */
export const FREE = {
  key: "free",
  label: "Free",
  credits: 100,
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
    ads: "Shown",
    backups: "every 24h, kept 7 days",
    monetization: "Not included",
    monetize: "Not included",
    planMode: "Not included",
    topUps: "Not included",
  },
  badge: null,
};

/** @type {Plan} */
export const PRO = {
  key: "pro",
  label: "Pro",
  credits: 500,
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
    ads: "Hidden",
    backups: "every 24h, kept 30 days",
    monetization: "Not included",
    monetize: "Not included",
    planMode: "Not included",
    topUps: "Included",
  },
  badge: null,
};

/** @type {ReadonlyArray<Plan>} */
export const MAX_VARIANTS = [
  {
    key: "max",
    label: "Max",
    credits: 2000,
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
      ads: "Hidden",
      backups: "every 1h, kept 30 days",
      monetization: "Included",
      monetize: "Included",
      planMode: "Included",
      topUps: "Included",
    },
    badge: null,
  },
  {
    key: "max5k",
    label: "Max",
    credits: 5000,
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
      ads: "Hidden",
      backups: "every 1h, kept 30 days",
      monetization: "Included",
      monetize: "Included",
      planMode: "Included",
      topUps: "Included",
    },
    badge: "-10% off",
  },
  {
    key: "max10k",
    label: "Max",
    credits: 10000,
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
      ads: "Hidden",
      backups: "every 1h, kept 30 days",
      monetization: "Included",
      monetize: "Included",
      planMode: "Included",
      topUps: "Included",
    },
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
