"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { CurriculumDownload } from "./curriculum-download";
import { curriculumDescription, curriculumModules, sessionCards, type CurriculumModuleId } from "./curriculum-data";
import { CurriculumTabs } from "./curriculum-tabs";
import { CurriculumTopicCard } from "./curriculum-topic-card";
import { DedicatedSessions } from "./dedicated-sessions";

export function CurriculumSection() {
  const [activeModuleId, setActiveModuleId] = useState<CurriculumModuleId>("all");
  const activeModule = useMemo(
    () => curriculumModules.find((module) => module.id === activeModuleId) ?? curriculumModules[0],
    [activeModuleId],
  );
  const [selectedTopicId, setSelectedTopicId] = useState(activeModule.leftTopics[0].id);
  const selectedTopic = activeModule.leftTopics.find((topic) => topic.id === selectedTopicId) ?? activeModule.leftTopics[0];

  function handleModuleChange(moduleId: CurriculumModuleId) {
    const nextModule = curriculumModules.find((module) => module.id === moduleId) ?? curriculumModules[0];
    setActiveModuleId(nextModule.id);
    setSelectedTopicId(nextModule.leftTopics[0].id);
  }

  return (
    <section className="curriculum-shell relative mx-auto mt-8 min-h-[1436px] w-full overflow-hidden rounded-[43px] px-5 pb-10 pt-6 sm:mt-12 sm:px-10 xl:mt-16 lg:px-0 lg:pt-[27px]" aria-labelledby="curriculum-heading">
      <Image src="/assets/curriculum-bg-ref.svg" alt="" fill priority={false} aria-hidden="true" className="curriculum-shell__background object-cover" />
      <div className="curriculum-shell__content relative z-[1]">
        <h2 id="curriculum-heading" className="mx-auto max-w-[1051px] text-center font-body text-[clamp(2rem,2.62vw,37.34px)] font-semibold leading-[42.91px] text-black">
          Full Curriculum of Our <span className="text-(--color-curriculum-cyan)">Digital Marketing</span> Online Training
        </h2>
        <p className="mx-auto mt-5 max-w-[1203px] text-center font-body text-[clamp(0.95rem,1.14vw,16.28px)] font-normal leading-[30.52px] tracking-[0.16px] text-black">
          {curriculumDescription}
        </p>

        <div className="mt-12 sm:mt-[46px]">
          <CurriculumTabs modules={curriculumModules} activeModuleId={activeModule.id} onModuleChange={handleModuleChange} />
        </div>

        <div id="curriculum-panel" role="tabpanel" aria-labelledby={`curriculum-tab-${activeModule.id}`} className="curriculum-panel mx-auto mt-5 max-w-[744px]">
          <div className="curriculum-cards flex flex-col items-center gap-5 lg:flex-row lg:items-start lg:justify-center lg:gap-[96px]">
            <div className="flex w-full max-w-[320px] flex-col items-start gap-4">
              <CurriculumTopicCard side="left" topics={activeModule.leftTopics} selectedTopicId={selectedTopic.id} selectedRelatedTopicId={selectedTopic.relatedTopicId} onTopicSelect={setSelectedTopicId} />
              <CurriculumDownload />
            </div>
            <CurriculumTopicCard side="right" topics={activeModule.rightTopics} selectedTopicId={selectedTopic.id} selectedRelatedTopicId={selectedTopic.relatedTopicId} />
          </div>
        </div>

        <div className="mt-6 sm:mt-[15px]">
          <DedicatedSessions cards={sessionCards} />
        </div>
      </div>
    </section>
  );
}
