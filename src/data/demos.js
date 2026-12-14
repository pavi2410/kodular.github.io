/**
 * Demo clip metadata. Posters are real Creator captures (`-m` is the tighter mobile crop);
 * mp4/webm are filled in when the real Creator captures are produced. Paths are relative to /public.
 */
import { B } from "../utils/base.js";

export const DEMOS = {
  promptToScreen: {
    title: "Prompt to layout",
    caption: "Describe a screen and watch the components land.",
    src: `${B}videos/prompt-to-screen.mp4`,
    webm: `${B}videos/prompt-to-screen.webm`,
    poster: `${B}videos/posters/prompt.jpg`,
    posterM: `${B}videos/posters/prompt-m.jpg`,
  },
  promptAi: {
    title: "Prompt to layout (AI page hero)",
    caption: "Describe a screen and watch the components land.",
    poster: `${B}videos/posters/prompt-ai.jpg`,
    posterM: `${B}videos/posters/prompt-ai-m.jpg`,
  },
  reviewApply: {
    title: "Review before apply",
    caption: "Check the proposed changes, then apply them.",
    src: `${B}videos/review-apply.mp4`,
    webm: `${B}videos/review-apply.webm`,
    poster: `${B}videos/posters/review.jpg`,
    posterM: `${B}videos/posters/review-m.jpg`,
  },
  chatToBlocks: {
    title: "Chat to blocks",
    caption: "Drag the generated blocks from the chat into the canvas.",
    src: `${B}videos/chat-to-blocks.mp4`,
    webm: `${B}videos/chat-to-blocks.webm`,
    poster: `${B}videos/posters/chat-blocks.jpg`,
    posterM: `${B}videos/posters/chat-blocks-m.jpg`,
  },
  threeViews: {
    title: "Blocks in the chat",
    caption: "See the generated blocks, download them as an image, or drag them into the canvas.",
    src: `${B}videos/three-views.mp4`,
    webm: `${B}videos/three-views.webm`,
    poster: `${B}videos/posters/views.jpg`,
    posterM: `${B}videos/posters/views-m.jpg`,
  },
  planMode: {
    title: "Plan Mode",
    caption: "Approve a multi-screen plan and watch it build in parallel.",
    src: `${B}videos/plan-mode.mp4`,
    webm: `${B}videos/plan-mode.webm`,
    poster: `${B}videos/posters/plan.jpg`,
    posterM: `${B}videos/posters/plan-m.jpg`,
  },
  liveDebug: {
    title: "Live debug",
    caption: "Read live variables, properties, and logs while the app runs.",
    src: `${B}videos/live-debug.mp4`,
    webm: `${B}videos/live-debug.webm`,
    poster: `${B}videos/posters/debug.jpg`,
    posterM: `${B}videos/posters/debug-m.jpg`,
  },
  visualRead: {
    title: "Visual read",
    caption: "Ask about a clipped layout and let the AI inspect the preview.",
    poster: `${B}videos/posters/visual.jpg`,
    posterM: `${B}videos/posters/visual-m.jpg`,
  },
  blocksShip: {
    title: "Blocks first, then ship",
    caption: "Build with blocks, ask for the wiring, and publish.",
    poster: `${B}videos/posters/ship.jpg`,
    posterM: `${B}videos/posters/ship-m.jpg`,
  },
};
