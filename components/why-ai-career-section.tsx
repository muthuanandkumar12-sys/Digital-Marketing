"use client";

import { gsap } from "gsap";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { whyAiFeatures, whyAiIconMasks, type WhyAiIconId } from "./why-ai-career-content";

const sectionDescription =
  "Digital marketing is going through its biggest shift since the rise of social media. Generative AI tools like ChatGPT, Gemini, and Perplexity are now part of every marketer's day, from keyword research and content creation to digital advertising and email campaigns. Our live online training reaches learners across Tamil Nadu, helping them combine modern digital marketing tools with AI to run real-world marketing campaigns that deliver results.";

const socialIconLayers: Record<WhyAiIconId, readonly [string, string]> = {
  x: ["x", "x_2"],
  linkedin: ["linkedin", "linkedin_2"],
  pinterest: ["pinterest", "pinterest_2"],
  instagram: ["instagram", "instagram_2"],
  youtube: ["youtube", "youtube_2"],
};

export function WhyAiCareerSection() {
  const [activeIcon, setActiveIcon] = useState<WhyAiIconId | null>(null);
  const socialIconRefs = useRef<Partial<Record<WhyAiIconId, SVGGElement>>>({});
  const socialIconHitboxRefs = useRef<Partial<Record<WhyAiIconId, SVGRectElement>>>({});

  useEffect(() => {
    const cleanups = whyAiIconMasks.map(({ id }) => {
      const icon = socialIconRefs.current[id];
      const hitbox = socialIconHitboxRefs.current[id];
      if (!icon || !hitbox) {
        return undefined;
      }

      const hoverTimeline = gsap
        .timeline({ paused: true })
        .to(icon, { y: -8, duration: 0.16, ease: "power2.out" })
        .to(icon, { y: 2, duration: 0.1, ease: "power1.in" })
        .to(icon, { y: 0, duration: 0.16, ease: "bounce.out" });

      const handlePointerEnter = () => {
        gsap.killTweensOf(icon);
        hoverTimeline.restart();
      };
      const handlePointerLeave = () => {
        hoverTimeline.pause();
        gsap.to(icon, { y: 0, duration: 0.2, ease: "power2.out", overwrite: true });
      };

      hitbox.addEventListener("pointerenter", handlePointerEnter);
      hitbox.addEventListener("pointerleave", handlePointerLeave);

      return () => {
        hitbox.removeEventListener("pointerenter", handlePointerEnter);
        hitbox.removeEventListener("pointerleave", handlePointerLeave);
        hoverTimeline.kill();
        gsap.killTweensOf(icon);
        gsap.set(icon, { clearProps: "transform" });
      };
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup?.());
    };
  }, []);

  return (
    <section className="why-ai-career" aria-labelledby="why-ai-career-heading">
      <div className="why-ai-career__canvas">
        <svg
          viewBox="0 0 1424 553"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="why-ai-career__background"
        >
          <use href="/assets/why-ai-career-bg.svg#Group%201430105149" />
        </svg>

        <div className="why-ai-career__social-icons" aria-hidden="true">
          {whyAiIconMasks.map(({ id, x, y, width, height, rotation }) => {
            const [glowLayer, iconLayer] = socialIconLayers[id];

            return (
              <svg key={id} viewBox="0 0 1424 553" preserveAspectRatio="none" className="why-ai-career__social-icon">
                <g
                  ref={(element) => {
                    if (element) {
                      socialIconRefs.current[id] = element;
                    } else {
                      delete socialIconRefs.current[id];
                    }
                  }}
                  className="why-ai-career__social-icon-group"
                >
                  <use href={`/assets/why-ai-career-bg.svg#${glowLayer}`} />
                  <use href={`/assets/why-ai-career-bg.svg#${iconLayer}`} />
                </g>
                <rect
                  ref={(element) => {
                    if (element) {
                      socialIconHitboxRefs.current[id] = element;
                    } else {
                      delete socialIconHitboxRefs.current[id];
                    }
                  }}
                  x={x}
                  y={y}
                  width={width}
                  height={height}
                  fill="transparent"
                  pointerEvents="all"
                  className="why-ai-career__social-icon-hitbox"
                  transform={`rotate(${rotation} ${x + width / 2} ${y + height / 2})`}
                />
              </svg>
            );
          })}
        </div>

        <h2 id="why-ai-career-heading" className="why-ai-career__heading">
          Why Digital Marketing With AI Is the New Career Standard
        </h2>
        <p className="why-ai-career__description">{sectionDescription}</p>

        <div className="why-ai-career__feature-list" role="list" aria-label="Reasons to learn AI-powered digital marketing">
          {whyAiFeatures.map((feature) => (
            <div
              key={feature.id}
              role="listitem"
              tabIndex={0}
              aria-controls={`why-ai-career-icon-${feature.iconId}`}
              className={`why-ai-career__feature why-ai-career__feature--${feature.id}`}
              style={{
                "--why-ai-feature-x": `${feature.x / 1424 * 100}%`,
                "--why-ai-feature-y": `${feature.y / 553 * 100}%`,
                "--why-ai-feature-width": `${feature.width / 1424 * 100}%`,
                "--why-ai-feature-height": `${feature.height / 553 * 100}%`,
              } as CSSProperties}
              onPointerEnter={() => setActiveIcon(feature.iconId)}
              onPointerLeave={() => setActiveIcon(null)}
              onFocus={() => setActiveIcon(feature.iconId)}
              onBlur={() => setActiveIcon(null)}
            >
              <span>{feature.text}</span>
            </div>
          ))}
        </div>

        <div className="why-ai-career__icon-masks" aria-hidden="true">
          {whyAiIconMasks.map((icon) => (
            <span
              key={icon.id}
              id={`why-ai-career-icon-${icon.id}`}
              className={`why-ai-career__icon-mask why-ai-career__icon-mask--${icon.id} ${activeIcon === icon.id ? "is-active" : ""}`}
              style={{
                "--why-ai-icon-x": `${icon.x / 1424 * 100}%`,
                "--why-ai-icon-y": `${icon.y / 553 * 100}%`,
                "--why-ai-icon-width": `${icon.width / 1424 * 100}%`,
                "--why-ai-icon-height": `${icon.height / 553 * 100}%`,
                "--why-ai-icon-rotation": `${icon.rotation}deg`,
                "--why-ai-icon-glow": icon.glow,
              } as CSSProperties}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
