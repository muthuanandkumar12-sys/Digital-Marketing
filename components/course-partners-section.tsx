import Image from "next/image";
import Link from "next/link";
import {
  batchCards,
  certificateHighlights,
  enrollmentContent,
  feeFeatures,
  partnerLogos,
  selfPacedBenefits,
} from "./course-partners-content";
import { FaqSection } from "./faq-section";
import { PartnerLogoMarquee } from "./partner-logo-marquee";

function CertificateOffer() {
  return (
    <div className="course-partners__certificate-grid">
      <div className="course-partners__certificate-copy">
        {certificateHighlights.map((highlight) => (
          <div className="course-partners__certificate-highlight" key={highlight.title}>
            <h3>{highlight.title}</h3>
            <p>{highlight.description}</p>
          </div>
        ))}
      </div>
      <Image
        src="/assets/course-certificate.svg"
        alt="Professional digital marketing course certificate awarded to Arun"
        width={447}
        height={319}
        className="course-partners__certificate-art"
      />
    </div>
  );
}

function LiveBatchCard({
  title,
  schedule,
  duration,
  recordings,
  ctaLabel,
}: (typeof batchCards)[number]) {
  return (
    <article className="course-partners__batch-card">
      <h3>{title}</h3>
      <p className="course-partners__batch-schedule">{schedule}</p>
      <p className="course-partners__batch-duration">
        {duration.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>
      <p className="course-partners__batch-recordings">{recordings}</p>
      <Link href="#enroll" className="course-partners__pill-link">
        {ctaLabel}
      </Link>
    </article>
  );
}

function LiveBatches() {
  return (
    <div className="course-partners__batch-grid">
      {batchCards.map((batch) => (
        <LiveBatchCard key={batch.id} {...batch} />
      ))}
    </div>
  );
}

function SelfPacedOffer() {
  return (
    <article className="course-partners__self-paced-card">
      <div className="course-partners__self-paced-copy">
        <h3>Self-Paced</h3>
        <p className="course-partners__self-paced-title">Learn at your own schedule</p>
        <p className="course-partners__self-paced-description">
          Prefer to learn on your own time? Get the full recorded course with lifetime access.
        </p>
        <Link href="#enroll" className="course-partners__outline-link">
          Explore self-paced course
        </Link>
      </div>
      <ul className="course-partners__benefits">
        {selfPacedBenefits.map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>
    </article>
  );
}

function CourseFees() {
  return (
    <article className="course-partners__fees-card">
      <h3>
        Check Our <span>Digital Marketing</span>
        <br />
        Online Course Fees
      </h3>
      <div className="course-partners__fee-features">
        <ul>
          {feeFeatures.left.map((feature) => (
            <li key={feature}>✔ {feature}</li>
          ))}
        </ul>
        <ul>
          {feeFeatures.right.map((feature) => (
            <li key={feature}>✔ {feature}</li>
          ))}
        </ul>
      </div>
      <div className="course-partners__price-row">
        <del>₹50,000</del>
        <strong>₹15,000/-</strong>
      </div>
      <Link href="#enroll" className="course-partners__apply-link">
        Apply Now
      </Link>
    </article>
  );
}

function EnrollmentCta() {
  return (
    <section id="enroll" className="course-partners__enrollment" aria-labelledby="enrollment-heading">
      <Image
        src="/assets/enrollment-person.png"
        alt="Illustrated learner sitting in a chair while using a laptop"
        width={1536}
        height={1536}
        className="course-partners__enrollment-person"
      />
      <div className="course-partners__enrollment-panel">
        <h2 id="enrollment-heading">{enrollmentContent.title}</h2>
        <p>{enrollmentContent.description}</p>
        <div className="course-partners__enrollment-actions">
          <Link href="#enroll" className="course-partners__enrollment-link">
            {enrollmentContent.enrollLabel}
          </Link>
          <Link href="#enroll" className="course-partners__enrollment-link">
            {enrollmentContent.counselorLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function CoursePartnersSection() {
  return (
    <section className="course-partners-section" aria-labelledby="course-partners-heading">
      <div className="course-partners__canvas">
        <div className="course-partners__background" aria-hidden="true" />

        <h2 id="course-partners-heading" className="course-partners__trust-heading">
          Trusted by <span>Top Hiring</span> Partners
        </h2>
        <PartnerLogoMarquee logos={partnerLogos} />

        <h2 className="course-partners__certificate-heading">
          Boost Your Resume With a Digital Marketing Online Course
          <br />
          With Certificate
        </h2>
        <CertificateOffer />

        <h2 className="course-partners__batches-heading">
          Live Batches for <span>Our Digital Marketing</span> Classes Online
        </h2>
        <LiveBatches />
        <SelfPacedOffer />
        <CourseFees />
        <FaqSection />

        <div className="course-partners__mobile-spacer" aria-hidden="true" />
        <EnrollmentCta />
      </div>
    </section>
  );
}
