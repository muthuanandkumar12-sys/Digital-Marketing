import type { PartnerLogo } from "./course-partners-content";

interface PartnerLogoMarkProps {
  logo: PartnerLogo;
  isDuplicate?: boolean;
}

function PartnerLogoMark({ logo, isDuplicate = false }: PartnerLogoMarkProps) {
  return (
    <li className="course-partners__logo-item" aria-hidden={isDuplicate || undefined}>
      <svg
        viewBox="0 0 159.415 53.1382"
        role={isDuplicate ? undefined : "img"}
        aria-label={isDuplicate ? undefined : logo.name}
        className="course-partners__logo"
        focusable="false"
        tabIndex={isDuplicate ? -1 : 0}
      >
        {!isDuplicate ? <title>{logo.name}</title> : null}
        <image
          href="/assets/course-partners-source.svg"
          x={-logo.sourceX}
          y={-147.707}
          width="1424"
          height="3683"
          preserveAspectRatio="none"
        />
      </svg>
    </li>
  );
}

interface PartnerLogoMarqueeProps {
  logos: readonly PartnerLogo[];
}

export function PartnerLogoMarquee({ logos }: PartnerLogoMarqueeProps) {
  return (
    <div className="course-partners__logo-viewport" role="region" aria-label="Trusted hiring partners">
      <div className="course-partners__logo-track">
        <ul className="course-partners__logo-sequence">
          {logos.map((logo) => (
            <PartnerLogoMark key={logo.id} logo={logo} />
          ))}
        </ul>
        <ul className="course-partners__logo-sequence" aria-hidden="true">
          {logos.map((logo) => (
            <PartnerLogoMark key={`${logo.id}-duplicate`} logo={logo} isDuplicate />
          ))}
        </ul>
      </div>
    </div>
  );
}
