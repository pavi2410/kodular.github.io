/**
 * Competitor comparison rows. Every row carries a source and the page shows
 * the verified date. Re-check the linked public pages before changing a cell.
 */
export const COMPARISON = {
  verifiedOn: "2026-12-13",
  sources: {
    thunkable: "https://docs.thunkable.com/",
    appInventor: "https://ai2a.appinventor.mit.edu/reference/other/",
    bubble: "https://bubble.io/pricing",
    lovable: "https://docs.lovable.dev/introduction/plans-and-credits",
    manus: "https://manus.im/help/credits",
  },
  rows: [
    {
      label: "Visual blocks",
      kodular: "Yes, drag and drop",
      thunkable: "Yes. Blocks plus AI and code",
      appInventor: "Yes",
      bubble: "No. Visual web canvas",
      lovable: "No. Generated web code",
      manus: "No. Prompt-built web apps",
    },
    {
      label: "AI edits the real project",
      kodular: "Yes. Components, properties, and blocks",
      thunkable: "Partial. AI plus code edits",
      appInventor: "No",
      bubble: "Partial. AI agent edits the visual project",
      lovable: "Partial. Generates web code",
      manus: "Partial. Generates web code",
    },
    {
      label: "Extensions",
      kodular: "Yes. Import from file or URL",
      thunkable: "No",
      appInventor: "Yes",
      bubble: "Plugins",
      lovable: "Connectors",
      manus: "No",
    },
    {
      label: "Monetization",
      kodular: "44 ad components across ten networks, included with Max",
      thunkable: "AdMob ads and in-app purchases",
      appInventor: "No",
      bubble: "In-app purchases",
      lovable: "Payments via connectors",
      manus: "Stripe payments",
    },
    {
      label: "Free tier",
      kodular: "Yes. 100 AI credits and 10 projects",
      thunkable: "Yes, limited",
      appInventor: "Yes",
      bubble: "Yes, limited",
      lovable: "Yes, limited",
      manus: "Yes, limited",
    },
    {
      label: "Live testing",
      kodular: "Companion",
      thunkable: "Yes",
      appInventor: "Companion",
      bubble: "Preview and on-device testing",
      lovable: "Preview",
      manus: "Web preview",
    },
    {
      label: "Publishing",
      kodular: "Google Play",
      thunkable: "App Store and Google Play",
      appInventor: "Google Play and App Store",
      bubble: "Web, App Store and Google Play",
      lovable: "Web",
      manus: "Web",
    },
  ],
};
