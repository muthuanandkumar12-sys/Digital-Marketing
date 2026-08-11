import Image from "next/image";
import type { CSSProperties } from "react";
import { OrbitIconArtwork, ORBIT_CENTER, ORBIT_VIEWBOX_HEIGHT, ORBIT_VIEWBOX_WIDTH } from "./orbit-layer";
import { orbitIconData, type OrbitDirection } from "./orbit-icon-data";

const orbitRings = [
  { id: "fill-outer", className: "tools-orbit__ring--fill-outer", center: [711.62, 640.2478], radius: 390.572 },
  { id: "fill-large", className: "tools-orbit__ring--fill-large", center: [711.239, 639.8578], radius: 346.12 },
  { id: "fill-medium", className: "tools-orbit__ring--fill-medium", center: [710.48, 639.8678], radius: 291.409 },
  { id: "fill-small", className: "tools-orbit__ring--fill-small", center: [711.619, 640.2378], radius: 235.559 },
  { id: "fill-inner", className: "tools-orbit__ring--fill-inner", center: [711.62, 640.2478], radius: 174.01 },
  { id: "line-large", className: "tools-orbit__ring--line-large", center: [712.444, 642.0678], radius: 476.066 },
  { id: "line-outer", className: "tools-orbit__ring--line-outer", center: [712.464, 652.1178], radius: 567.201 },
  { id: "line-organic", className: "tools-orbit__ring--line-organic", center: [711.62, 640.2478], radius: 310.35 },
] as const;

const orbitDots = [
  { id: "dot-cyan", center: [433.822, 408.5578], color: "#24B8EC" },
  { id: "dot-blue-1", center: [931.421, 356.1378], color: "#258FB4" },
  { id: "dot-blue-2", center: [1260.84, 511.8078], color: "#258FB4" },
  { id: "dot-blue-3", center: [619.274, 175.9878], color: "#258FB4" },
] as const;

const centerXPercent = `${(ORBIT_CENTER.x / ORBIT_VIEWBOX_WIDTH) * 100}%`;
const centerYPercent = `${(ORBIT_CENTER.y / ORBIT_VIEWBOX_HEIGHT) * 100}%`;

function percentX(value: number) {
  return `${(value / ORBIT_VIEWBOX_WIDTH) * 100}%`;
}

function percentY(value: number) {
  return `${(value / ORBIT_VIEWBOX_HEIGHT) * 100}%`;
}

function sizeX(value: number) {
  return `${(value / ORBIT_VIEWBOX_WIDTH) * 100}%`;
}

function sizeY(value: number) {
  return `${(value / ORBIT_VIEWBOX_HEIGHT) * 100}%`;
}

function motionClass(direction: OrbitDirection) {
  return direction === "clockwise"
    ? "tools-orbit__icon-motion--clockwise"
    : "tools-orbit__icon-motion--counter-clockwise";
}

function iconStyle(icon: (typeof orbitIconData)[number]): CSSProperties {
  return {
    "--orbit-icon-x": percentX(icon.center[0]),
    "--orbit-icon-y": percentY(icon.center[1]),
    "--orbit-icon-width": sizeX(icon.size),
    "--orbit-icon-height": sizeY(icon.size),
    "--orbit-duration": `${icon.duration}s`,
    "--orbit-delay": `${icon.delay ?? 0}s`,
  } as CSSProperties;
}

export function ToolsOrbit() {
  return (
    <div
      className="tools-orbit relative mx-auto h-[450px] w-full max-w-[1320px] overflow-hidden sm:h-[540px] lg:h-[636px]"
      role="group"
      aria-label="Digital marketing tools orbit"
    >
      <div
        aria-hidden="true"
        className="tools-orbit__stage"
        style={{
          "--orbit-center-x": centerXPercent,
          "--orbit-center-y": centerYPercent,
        } as CSSProperties}
      >
        <div className="tools-orbit__glow" />
        <div className="tools-orbit__rings">
          {orbitRings.map((ring) => (
            <span
              key={ring.id}
              className={`tools-orbit__ring ${ring.className}`}
              style={{
                "--orbit-ring-x": percentX(ring.center[0]),
                "--orbit-ring-y": percentY(ring.center[1]),
                "--orbit-ring-width": sizeX(ring.radius * 2),
                "--orbit-ring-height": sizeY(ring.radius * 2),
              } as CSSProperties}
            />
          ))}
        </div>
        <div className="tools-orbit__dots">
          {orbitDots.map((dot) => (
            <span
              key={dot.id}
              className="tools-orbit__dot"
              style={{
                "--orbit-dot-x": percentX(dot.center[0]),
                "--orbit-dot-y": percentY(dot.center[1]),
                "--orbit-dot-width": sizeX(4.51063),
                "--orbit-dot-height": sizeY(4.51063),
                "--orbit-dot-color": dot.color,
              } as CSSProperties}
            />
          ))}
        </div>
        {orbitIconData.map((icon) => (
          <div
            key={icon.assetId}
            className={`tools-orbit__icon-motion ${motionClass(icon.direction)}`}
            style={iconStyle(icon)}
          >
            <OrbitIconArtwork assetId={icon.assetId} center={icon.center} size={icon.size} />
          </div>
        ))}
        <div
          className="tools-orbit__shopify-motion"
          style={{
            "--orbit-duration": "48s",
            "--orbit-delay": "-20s",
          } as CSSProperties}
        >
          <div className="tools-orbit__shopify-art">
            <span className="tools-orbit__shopify-halo" />
            <Image src="/assets/shopify-icon.png" alt="" width={38} height={38} />
          </div>
        </div>
      </div>
      <p className="tools-orbit__label absolute inset-x-0 bottom-[30px] z-[3] text-center font-body text-[20px] font-semibold uppercase leading-[30px] text-(--color-tools-label) sm:text-[22px] sm:leading-[34px] lg:bottom-[34px] lg:text-[24.06px] lg:leading-[36.38px]">
        Digital
        <br />
        Marketing
      </p>
    </div>
  );
}
