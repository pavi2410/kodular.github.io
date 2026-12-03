/**
 * Competitor comparison rows. Every row carries a source and the page shows
 * the verified date. Re-check the linked public pages before changing a cell.
 */
export const COMPARISON = {
  verifiedOn: "2026-12-03",
  sources: {
    thunkable: "https://thunkable.com/features",
    appInventor: "https://appinventor.mit.edu/",
    bubble: "https://bubble.io/features",
    lovable: "https://lovable.dev/",
  },
  rows: [
    {
      label: "Visual blocks",
      kodular: "Yes — drag and drop",
      thunkable: "No — AI plus a code editor",
      appInventor: "Yes",
      bubble: "No — web canvas",
      lovable: "No — generated web code",
    },
    {
      label: "AI edits the real project",
      kodular: "Yes — components, properties, and blocks",
      thunkable: "Partial — AI plus code edits",
      appInventor: "No",
      bubble: "Partial — AI for web apps",
      lovable: "Partial — generates web code",
    },
    {
      label: "Extensions",
      kodular: "Yes — import from file or URL",
      thunkable: "No",
      appInventor: "Yes",
      bubble: "Plugins",
      lovable: "No",
    },
    {
      label: "Monetization",
      kodular: "44 ad components across nine networks, included with Max",
      thunkable: "Ads and in-app purchases",
      appInventor: "No",
      bubble: "Yes",
      lovable: "No",
    },
    {
      label: "Free tier",
      kodular: "Yes — 100 AI credits and 10 projects",
      thunkable: "Yes — limited",
      appInventor: "Yes",
      bubble: "Yes — limited",
      lovable: "Yes — limited",
    },
    {
      label: "Live testing",
      kodular: "Companion",
      thunkable: "Yes",
      appInventor: "Companion",
      bubble: "Preview",
      lovable: "Preview",
    },
    {
      label: "Publishing",
      kodular: "Google Play",
      thunkable: "App Store and Google Play",
      appInventor: "Android",
      bubble: "Web",
      lovable: "Web",
    },
  ],
};
