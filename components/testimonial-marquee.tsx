import Image from "next/image";
import type { Testimonial } from "./real-time-projects-data";

interface TestimonialCardProps {
  testimonial: Testimonial;
  isDuplicate?: boolean;
}

function TestimonialCard({ testimonial, isDuplicate = false }: TestimonialCardProps) {
  return (
    <article className="testimonial-card" aria-hidden={isDuplicate || undefined}>
      <div className="testimonial-card__avatar" aria-hidden="true">
        <Image
          src={testimonial.imagePath}
          alt=""
          width={82}
          height={82}
          sizes="82px"
          className="testimonial-card__image"
        />
      </div>
      <div className="testimonial-card__content">
        <p className="testimonial-card__quote">“{testimonial.quote}”</p>
        <div className="testimonial-card__author">
          <strong>{testimonial.name}</strong>
          <span>{testimonial.role}</span>
        </div>
      </div>
    </article>
  );
}

interface TestimonialMarqueeProps {
  testimonials: readonly Testimonial[];
}

export function TestimonialMarquee({ testimonials }: TestimonialMarqueeProps) {
  return (
    <div className="testimonial-marquee" aria-label="Learner testimonials">
      <div className="testimonial-marquee__viewport">
        <div className="testimonial-marquee__row">
          <div className="testimonial-marquee__track">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
            {testimonials.map((testimonial) => (
              <TestimonialCard key={`${testimonial.id}-duplicate`} testimonial={testimonial} isDuplicate />
            ))}
          </div>
        </div>
      </div>
      <p className="testimonial-marquee__hint">Hover to pause and read</p>
    </div>
  );
}
