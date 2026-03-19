/** Mock/static data for localhost benchmark — no backend. */

export const tankConfig = {
  interior: { width: 3.6, height: 2.4, depth: 2.2 },
  filter: {
    scumCoverSeconds: 10,
    scumClearSpeed: 0.35,
  },
  blueFish: {
    wriggleDurationSec: 3,
  },
} as const;

export type RegionHint =
  | "top-center"
  | "top-left"
  | "center"
  | "bottom-left"
  | "bottom-right"
  | "bottom-center";

export const featureRegions: Record<string, RegionHint> = {
  waterline: "top-center",
  tankfilter: "top-left",
  bluefish: "center",
  shipwreck: "bottom-left",
  orangefish: "bottom-right",
  plant: "bottom-right",
  pebbles: "bottom-center",
};
