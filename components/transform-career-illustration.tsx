import Image from "next/image";
import type { CSSProperties } from "react";
import type { TransformCareerIllustration } from "./transform-career-data";

type TransformCareerIllustrationProps = {
  illustration: TransformCareerIllustration;
};

export function TransformCareerIllustration({ illustration }: TransformCareerIllustrationProps) {
  const style = {
    "--transform-career-x": `${illustration.x / 1424 * 100}%`,
    "--transform-career-y": `${illustration.y / 953 * 100}%`,
    "--transform-career-width": `${illustration.width / 1424 * 100}%`,
    "--transform-career-height": `${illustration.height / 953 * 100}%`,
  } as CSSProperties;

  return (
    <span
      className={`transform-career__illustration transform-career__illustration--${illustration.id}`}
      style={style}
      tabIndex={0}
      role="img"
      aria-label={illustration.alt}
    >
      <Image
        src={illustration.assetPath}
        alt=""
        fill
        sizes="(max-width: 640px) 24vw, 325px"
        className="transform-career__illustration-image"
      />
    </span>
  );
}
