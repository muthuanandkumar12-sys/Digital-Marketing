import Image from "next/image";
import { TransformCareerIllustration } from "./transform-career-illustration";
import { transformCareerIllustrations } from "./transform-career-data";

export function TransformCareerSection() {
  return (
    <section
      className="transform-career-section"
      aria-labelledby="transform-career-heading"
    >
      <div className="transform-career__canvas">
        <svg
          viewBox="0 0 1424 953"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="transform-career__background"
        >
          <use href="/assets/transform-career-bg.svg#Group%201430105149" />
        </svg>

        <Image
          src="/assets/transform-career-watermark.png"
          alt=""
          width={690}
          height={760}
          aria-hidden="true"
          className="transform-career__watermark"
        />

        <svg
          viewBox="0 0 1424 953"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="transform-career__route"
        >
          <path
            d="M 404 452 C 468 449 548 495 550 560 C 552 631 498 672 478 636 C 456 596 486 566 545 554 C 640 534 724 570 814 563 C 865 559 911 536 887 491 C 856 439 801 446 799 383 C 797 338 843 319 870 343 C 898 365 858 406 853 429 C 843 481 909 534 1003 538 C 1074 541 1131 498 1151 429 C 1168 375 1159 334 1181 313"
          />
        </svg>

        <h2 id="transform-career-heading" className="transform-career__heading">
          Transform <span>Your Career</span> With Velearn&apos;s Digital
          <br />
          Marketing Online Courses
        </h2>

        <div className="transform-career__copy transform-career__copy--trainer">
          <h3>Live Trainer-Led Classes</h3>
          <p>Clear learning path from foundation to expertise.</p>
        </div>

        <div className="transform-career__copy transform-career__copy--resume">
          <h3>Resume &amp; Portfolio Building</h3>
          <p>We shape your skills into resumes, portfolios, and interview success.</p>
        </div>

        <div className="transform-career__copy transform-career__copy--projects">
          <h3>Hands-on Projects &amp; Practice</h3>
          <p>Every topic includes assignments and real-world projects to build strong, job-ready skills.</p>
        </div>

        <div className="transform-career__copy transform-career__copy--free-career">
          <h3>Free Career Discussion</h3>
          <p>Connect with experts to choose the right career and course.</p>
        </div>

        <div className="transform-career__copy transform-career__copy--placement">
          <h3>End-to-End Placement Support</h3>
          <p>Train with mock interviews and learn to answer with confidence. Career support that stays until you get hired.</p>
        </div>

        <div className="transform-career__illustrations" role="group" aria-label="Career journey illustrations">
          {transformCareerIllustrations.map((illustration) => (
            <TransformCareerIllustration key={illustration.id} illustration={illustration} />
          ))}
        </div>
      </div>
    </section>
  );
}
