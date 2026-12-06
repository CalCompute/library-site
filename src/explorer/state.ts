import type { FlowType } from "./types";

export type Tab = "start" | "explore" | "map" | "journeys" | "compare" | "stakeholders" | "spectrum" | "changelog";
export type View = "strata" | "constellation";

export const S = {
  tab: "start" as Tab,
  approach: "empire",
  view: "strata" as View,
  flows: { request: true, money: true, control: false, location: false } as Record<FlowType, boolean>,
  bundling: false,
  labels: true,
  selected: null as string | null,
  compare: ["empire", "mghpcc", "cscs"] as string[],
  stake: "state",
  mapState: "california", // the Map view's chosen state, as a slug
  mapPick: "", // the system chosen in the Map view's embed (/embed/explorer/#map.<state>.<approach>)
  journey: "j-empire",
  step: 0,
};

/** /embed/explorer/: the library home page frames the 3-D view or the map alone (styles.css html.embed). */
export const EMBED = typeof location !== "undefined" && location.pathname.startsWith("/embed/");
/** Correction links go to the library's Suggest or correct form; a site without it leaves data-corrections off (Explorer.astro). */
export const CORRECTIONS = typeof document !== "undefined" && !!document.querySelector(".explorer[data-corrections]");

export const RM = typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
