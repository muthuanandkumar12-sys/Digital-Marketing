import { SkillPill } from "./skill-pill";
import { skillRows } from "./skills-tools-content";
import { ToolsOrbit } from "./tools-orbit";

export function SkillsToolsSection() {
  return (
    <section
      id="skills-and-tools"
      aria-labelledby="skills-and-tools-heading"
      className="skills-section relative mx-auto mt-8 min-h-[960px] w-full overflow-hidden rounded-(--radius-tools-section) bg-(--color-tools-black) px-5 pb-0 pt-12 sm:mt-12 sm:px-10 sm:pt-16 xl:mt-16 lg:min-h-[1127px] lg:px-0 lg:pt-[78px]"
    >
      <h2 id="skills-and-tools-heading" className="skills-section__heading text-center font-body text-[clamp(1.75rem,3.2vw,37.34px)] font-semibold leading-[1.25] text-white">
        Skills &amp; AI Tools You Need for Digital Marketing
      </h2>

      <div className="skills-section__pills relative z-[1] mx-auto mt-12 flex max-w-[1234px] flex-col items-center gap-5 sm:mt-16 sm:gap-6 lg:mt-[72px] lg:gap-[26px]">
        <ul className="skills-row skills-row--top flex w-full flex-col items-center gap-5 sm:grid sm:grid-cols-2 lg:flex lg:flex-row lg:justify-between lg:gap-0" aria-label="Core digital marketing skills">
          {skillRows.top.map((skill) => <SkillPill key={skill.id} skill={skill} />)}
        </ul>
        <ul className="skills-row skills-row--middle flex w-full max-w-[908px] flex-col items-center gap-5 sm:grid sm:grid-cols-2 lg:flex lg:flex-row lg:justify-between lg:gap-0" aria-label="Content and website skills">
          {skillRows.middle.map((skill) => <SkillPill key={skill.id} skill={skill} />)}
        </ul>
        <ul className="skills-row skills-row--bottom flex w-full max-w-[582px] flex-col items-center gap-5 sm:grid sm:grid-cols-2 lg:flex lg:flex-row lg:justify-between lg:gap-0" aria-label="Analytics and AI skills">
          {skillRows.bottom.map((skill) => <SkillPill key={skill.id} skill={skill} />)}
        </ul>
      </div>

      <ToolsOrbit />
    </section>
  );
}
