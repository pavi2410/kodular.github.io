import { B } from "../utils/base.js";

function recording(path, poster = path) {
  return {
    src: `${B}creator/${path}.mp4`,
    webm: `${B}creator/${path}.webm`,
    poster: `${B}creator/${poster}.webp`,
  };
}

function showcase(app) {
  return {
    ...recording(`showcase/${app}`, `showcase/${app}-poster`),
    designer: `${B}creator/showcase/${app}-designer.webp`,
    preview: `${B}creator/showcase/${app}-mobile.webp`,
  };
}

export const DEMOS = {
  promptToScreen: {
    title: "Prompt to layout",
    src: `${B}videos/prompt-to-screen.mp4`,
    webm: `${B}videos/prompt-to-screen.webm`,
    poster: `${B}videos/posters/prompt.jpg`,
    posterM: `${B}videos/posters/prompt-m.jpg`,
  },
  promptAi: {
    title: "Prompt to layout (AI page hero)",
    poster: `${B}videos/posters/prompt-ai.jpg`,
    posterM: `${B}videos/posters/prompt-ai-m.jpg`,
  },
  reviewApply: {
    ...recording("focus-flow/review-changes"),
    alt: "Apply four proposed changes to turn a 25-minute focus timer into a 45-minute study session.",
  },
  connectTimer: {
    ...recording("focus-flow/connect-timer"),
    alt: "Drag Timer Enabled from Timer into StartButton.Click, then add true from Logic.",
  },
  music: {
    ...showcase("music"),
    alt: "Choose a new album cover in the Picture menu and see it appear in the phone preview.",
  },
  expense: {
    ...showcase("expense"),
    alt: "Apply sample spending changes and see the amount over budget appear in red.",
  },
  event: {
    ...showcase("event"),
    alt: "Switch to Blocks and drag Do Scan from the Scanner drawer into ScanTicket.Click.",
  },
  chatToBlocks: {
    title: "Chat to blocks",
    src: `${B}videos/chat-to-blocks.mp4`,
    webm: `${B}videos/chat-to-blocks.webm`,
    poster: `${B}videos/posters/chat-blocks.jpg`,
    posterM: `${B}videos/posters/chat-blocks-m.jpg`,
  },
  threeViews: {
    title: "Blocks in the chat",
    src: `${B}videos/three-views.mp4`,
    webm: `${B}videos/three-views.webm`,
    poster: `${B}videos/posters/views.jpg`,
    posterM: `${B}videos/posters/views-m.jpg`,
  },
  planMode: {
    title: "Plan Mode",
    src: `${B}videos/plan-mode.mp4`,
    webm: `${B}videos/plan-mode.webm`,
    poster: `${B}videos/posters/plan.jpg`,
    posterM: `${B}videos/posters/plan-m.jpg`,
  },
  liveDebug: {
    title: "Live debug",
    src: `${B}videos/live-debug.mp4`,
    webm: `${B}videos/live-debug.webm`,
    poster: `${B}videos/posters/live-debug.jpg`,
    screenshot: `${B}videos/posters/debug.jpg`,
    screenshotM: `${B}videos/posters/debug-m.jpg`,
  },
  visualRead: {
    title: "Visual read",
    poster: `${B}videos/posters/visual.jpg`,
    posterM: `${B}videos/posters/visual-m.jpg`,
  },
  blocksShip: {
    title: "Blocks first, then ship",
    poster: `${B}videos/posters/ship.jpg`,
    posterM: `${B}videos/posters/ship-m.jpg`,
  },
};
