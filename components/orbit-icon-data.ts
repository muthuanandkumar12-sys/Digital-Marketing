export type OrbitDirection = "clockwise" | "counter-clockwise";

export type OrbitIconData = {
  assetId: string;
  center: readonly [number, number];
  size: number;
  duration: number;
  direction: OrbitDirection;
  delay?: number;
};

// Original logo-cluster centers and bounds from the supplied orbit artwork.
// Each entry is rendered as its own cropped SVG node, so the orbit motion never
// treats the artwork as one background image.
export const orbitIconData: readonly OrbitIconData[] = [
  { assetId: "Group 1597883106", center: [153.947, 561.5978], size: 88.0196, duration: 44, direction: "clockwise" },
  { assetId: "Group 1597883105", center: [1274.76, 563.2278], size: 88.6048, duration: 50, direction: "counter-clockwise", delay: -7 },
  { assetId: "Group 1597883104", center: [1057.01, 541.1878], size: 78.227, duration: 34, direction: "clockwise", delay: -4 },
  { assetId: "Group 1597883099", center: [409.411, 170.4778], size: 77.089, duration: 46, direction: "counter-clockwise", delay: -11 },
  { assetId: "Group 1597883107", center: [976.916, 400.7478], size: 81.9694, duration: 30, direction: "clockwise", delay: -9 },
  { assetId: "Group 1597883100", center: [358.36, 572.1778], size: 79.3167, duration: 36, direction: "counter-clockwise", delay: -14 },
  { assetId: "Group 1597883108", center: [490.866, 355.1378], size: 72.092, duration: 32, direction: "clockwise", delay: -3 },
  { assetId: "Group 1597883098", center: [549.958, 197.3578], size: 88, duration: 44, direction: "counter-clockwise", delay: -17 },
  { assetId: "Group 1597883111", center: [740.948, 282.7478], size: 68.1168, duration: 38, direction: "clockwise", delay: -8 },
  { assetId: "Group 1597883109", center: [1135.14, 271.0778], size: 77.492, duration: 48, direction: "counter-clockwise", delay: -12 },
  { assetId: "Group 1597883112", center: [804.713, 89.4978], size: 76.178, duration: 48, direction: "clockwise", delay: -20 },
  { assetId: "Group 1597883101", center: [947.573, 227.6178], size: 75.8082, duration: 40, direction: "clockwise", delay: -6 },
  { assetId: "Group 1597883103", center: [1141.04, 439.1378], size: 90.209, duration: 42, direction: "counter-clockwise", delay: -16 },
  { assetId: "Group 1597884317", center: [246.867, 322.8478], size: 73.3818, duration: 46, direction: "clockwise", delay: -10 },
  { assetId: "Group 1597884316", center: [266.669, 488.5478], size: 68.1284, duration: 38, direction: "counter-clockwise", delay: -5 },
];
