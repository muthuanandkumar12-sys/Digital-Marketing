import Image from "next/image";
import Link from "next/link";
import { courseContent } from "./course-content";
import { LeadForm } from "./lead-form";
import { SiteHeader } from "./site-header";

export function CourseHero() {
  return (
    <section aria-label="Live digital marketing course introduction" className="w-full bg-white">
      <section className="hero-shell relative mx-auto min-h-0 w-full overflow-hidden rounded-(--radius-hero-shell) border-[11px] border-white bg-(--color-hero-black) lg:min-h-[600px] lg:h-[min(600px,100dvh)]">
        <Image
          src="/assets/hero-glow.svg"
          alt=""
          width={1424}
          height={538}
          priority
          className="hero-glow"
        />

        <SiteHeader />

        <div className="hero-content grid min-w-0 min-h-[calc(100dvh-140px)] grid-cols-1 gap-10 px-6 pb-7 pt-8 sm:px-10 lg:min-h-[478px] lg:grid-cols-[minmax(0,1fr)_282px] lg:gap-12 lg:px-[78px] lg:pb-0 lg:pt-[64px] xl:gap-20">
          <div className="flex min-w-0 flex-col lg:justify-between">
            <div className="max-w-[735px]">
              <h1 className="font-display text-[clamp(2.3rem,4.05vw,40.49px)] font-bold leading-[1.33] tracking-[-0.045em] text-white sm:leading-[1.3]">
                {courseContent.title.map((part) => (
                  <span key={part.text} className={part.accent ? "text-(--color-hero-cyan)" : undefined}>
                    {part.text}
                  </span>
                ))}
              </h1>
              <p className="mt-5 max-w-[679px] text-[13.06px] leading-[21px] tracking-[0.01em] text-white sm:mt-4 lg:mt-4">
                {courseContent.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-4 sm:mt-7 lg:mt-6">
                <Link
                  href="#enroll"
                  className="hero-cta inline-flex min-h-[41px] items-center justify-center rounded-full bg-white px-7 text-[16.59px] font-bold leading-5 text-(--color-hero-navy) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-hero-cyan)"
                >
                  Enroll Now
                </Link>
                <Link
                  href="#demo"
                  className="hero-cta inline-flex min-h-[41px] items-center justify-center rounded-full bg-white px-3 text-[16.59px] font-bold leading-5 text-(--color-hero-navy) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-hero-cyan) sm:px-[11px]"
                >
                  Book a free Demo Class
                </Link>
              </div>
            </div>

            <nav aria-label="Breadcrumb" className="mt-10 lg:mb-7 lg:mt-0">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[16.01px] text-white">
                {courseContent.breadcrumbs.map((crumb, index) => (
                  <li key={crumb} className="flex items-center gap-x-2">
                    {index > 0 ? <span aria-hidden="true">/</span> : null}
                    {index === courseContent.breadcrumbs.length - 1 ? (
                      <span aria-current="page">{crumb}</span>
                    ) : (
                      <Link href="#course-navigation" className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-hero-cyan) hover:text-(--color-hero-cyan)">
                        {crumb}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <LeadForm />
        </div>

        <p className="hero-content absolute inset-x-0 bottom-2 px-5 text-center text-[clamp(0.875rem,1.14vw,16.28px)] tracking-[0.01em] text-white sm:bottom-2">
          {courseContent.batchNotice}
        </p>
      </section>
    </section>
  );
}
