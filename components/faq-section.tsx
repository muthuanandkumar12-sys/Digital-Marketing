import Image from "next/image";
import { faqItems, type FaqItem } from "./faq-data";

function FaqItemRow({ item }: { item: FaqItem }) {
  return (
    <details className="course-partners__faq-item">
      <summary className="course-partners__faq-question">
        <span>{item.question}</span>
        <Image
          src="/assets/faq-arrow.png"
          alt=""
          width={32}
          height={32}
          aria-hidden="true"
          className="course-partners__faq-arrow"
        />
      </summary>
      <p className="course-partners__faq-answer">{item.answer}</p>
    </details>
  );
}

export function FaqSection() {
  return (
    <section className="course-partners__faq" aria-labelledby="course-faq-heading">
      <h2 id="course-faq-heading">Frequently Asked Questions</h2>
      <div className="course-partners__faq-list">
        {faqItems.map((item) => (
          <FaqItemRow key={item.question} item={item} />
        ))}
      </div>
    </section>
  );
}
