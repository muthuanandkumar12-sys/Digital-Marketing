"use client";

import { gsap } from "gsap";
import { useLayoutEffect, useRef, type CSSProperties } from "react";
import type { SkillPillData } from "./skills-tools-content";

type SkillPillProps = {
  skill: SkillPillData;
};

const restingShadow = "0 0 12px rgba(255, 255, 255, 0.1)";

export function SkillPill({ skill }: SkillPillProps) {
  const cardRef = useRef<HTMLLIElement | null>(null);
  const glowRef = useRef<HTMLSpanElement | null>(null);
  const sweepRef = useRef<HTMLSpanElement | null>(null);

  useLayoutEffect(() => {
    const card = cardRef.current;
    const glow = glowRef.current;
    const sweep = sweepRef.current;

    if (!card || !glow || !sweep) {
      return undefined;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lift = reducedMotion ? -1 : -2;
    const scale = reducedMotion ? 1.004 : 1.012;
    const sweepOpacity = reducedMotion ? 0.36 : 0.78;
    let hoverTimeline: gsap.core.Timeline | undefined;

    gsap.set(sweep, { xPercent: -120, opacity: 0 });

    const animateIn = () => {
      hoverTimeline?.kill();
      hoverTimeline = gsap
        .timeline({ defaults: { overwrite: "auto" } })
        .to(
          card,
          {
            y: lift,
            scale,
            boxShadow: `0 0 18px ${skill.color}66, 0 0 34px ${skill.color}2e`,
            duration: reducedMotion ? 0.12 : 0.24,
            ease: "power2.out",
          },
          0,
        )
        .to(
          glow,
          {
            opacity: 1,
            filter: reducedMotion ? "blur(16px) brightness(1.2)" : "blur(19px) brightness(1.45)",
            duration: reducedMotion ? 0.12 : 0.3,
            ease: "power2.out",
          },
          0,
        )
        .to(
          sweep,
          {
            xPercent: 260,
            opacity: sweepOpacity,
            duration: reducedMotion ? 0.35 : 0.72,
            ease: "power1.inOut",
          },
          0,
        )
        .to(
          sweep,
          {
            opacity: 0,
            duration: reducedMotion ? 0.08 : 0.18,
            ease: "power1.out",
          },
          "-=0.18",
        );
    };

    const animateOut = () => {
      hoverTimeline?.kill();
      hoverTimeline = gsap
        .timeline({ defaults: { overwrite: "auto" } })
        .to(
          card,
          {
            y: 0,
            scale: 1,
            boxShadow: restingShadow,
            duration: 0.28,
            ease: "power2.out",
          },
          0,
        )
        .to(
          glow,
          {
            opacity: 0.98,
            filter: "blur(var(--glow-blur))",
            duration: 0.28,
            ease: "power2.out",
          },
          0,
        )
        .to(
          sweep,
          {
            xPercent: -120,
            opacity: 0,
            duration: 0.28,
            ease: "power2.out",
          },
          0,
        );
    };

    card.addEventListener("pointerenter", animateIn);
    card.addEventListener("pointerleave", animateOut);
    card.addEventListener("focusin", animateIn);
    card.addEventListener("focusout", animateOut);

    return () => {
      card.removeEventListener("pointerenter", animateIn);
      card.removeEventListener("pointerleave", animateOut);
      card.removeEventListener("focusin", animateIn);
      card.removeEventListener("focusout", animateOut);
      hoverTimeline?.kill();
      gsap.set(card, { clearProps: "transform,boxShadow" });
      gsap.set(glow, { clearProps: "opacity,filter" });
      gsap.set(sweep, { clearProps: "transform,opacity" });
    };
  }, [skill.color]);

  const glowStyle = {
    backgroundColor: skill.color,
    maskImage: `url(${skill.glowAsset})`,
    WebkitMaskImage: `url(${skill.glowAsset})`,
  } as CSSProperties;

  return (
    <li
      ref={cardRef}
      tabIndex={0}
      className="skill-pill relative flex min-h-[67px] w-full max-w-[260px] items-center overflow-hidden rounded-[14px] border border-white/20 bg-black px-5 py-3 pl-[70px] text-left shadow-(--shadow-skill-pill)"
      style={{ "--skill-color": skill.color } as CSSProperties}
    >
      <span ref={sweepRef} aria-hidden="true" className="skill-pill__sweep pointer-events-none absolute" />
      <span
        ref={glowRef}
        aria-hidden="true"
        className="skill-pill__glow pointer-events-none absolute left-0 top-0 h-full w-[38px]"
        style={glowStyle}
      />
      <span className="relative z-[2] text-[15.53px] leading-[22px] tracking-[0.16px] text-white">
        {skill.label}
      </span>
    </li>
  );
}
