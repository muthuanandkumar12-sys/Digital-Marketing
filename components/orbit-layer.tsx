import type { CSSProperties } from "react";

export const ORBIT_VIEWBOX = "0 0 1319.5624 636.3878";
export const ORBIT_VIEWBOX_WIDTH = 1319.5624;
export const ORBIT_VIEWBOX_HEIGHT = 636.3878;
export const ORBIT_CENTER = { x: 711.62, y: 640.2478 } as const;

function assetHref(assetId: string) {
  return `/assets/tools-radial-bg.svg#${encodeURIComponent(assetId)}`;
}

type OrbitIconArtworkProps = {
  assetId: string;
  center: readonly [number, number];
  size: number;
  className?: string;
  style?: CSSProperties;
};

export function OrbitIconArtwork({ assetId, center, size, className = "", style }: OrbitIconArtworkProps) {
  const [centerX, centerY] = center;
  const halfSize = size / 2;

  return (
    <svg
      viewBox={`${centerX - halfSize} ${centerY - halfSize} ${size} ${size}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={`tools-orbit__icon-art ${className}`}
      style={style}
    >
      <use href={assetHref(assetId)} />
    </svg>
  );
}
