import Image from "next/image";

export function CurriculumDownload() {
  return (
    <a
      href="#download-syllabus"
      className="curriculum-download inline-flex h-[34px] items-center gap-3 rounded-(--radius-curriculum-download) bg-(--color-curriculum-navy-alpha) px-3.5 text-[15.05px] font-medium tracking-[-0.45px] text-black transition-colors hover:bg-(--color-curriculum-navy-alpha-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-curriculum-cyan)"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white">
        <Image src="/assets/download-icon-ref.svg" alt="" width={14} height={14} aria-hidden="true" className="h-3.5 w-3.5" />
      </span>
      Download Full Syllabus
    </a>
  );
}
