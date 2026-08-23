import { useCallback, useEffect, useRef, useState } from "react";
import { HiChevronLeft, HiChevronRight, HiStar } from "react-icons/hi";
import { testimonials } from "../data/testimonials";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % testimonials.length);
  }, []);

  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || prefersReduced) return undefined;
    timerRef.current = setInterval(next, 5500);
    return () => clearInterval(timerRef.current);
  }, [paused, next]);

  const t = testimonials[index];

  return (
    <section id="testimonials">
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">Testimonials</p>
          <h2>What Our Members Say.</h2>
        </div>

        <div
          className="testimonial"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="testimonial__stars" aria-hidden="true">
            {Array.from({ length: t.rating }).map((_, i) => (
              <HiStar key={i} />
            ))}
          </div>
          <p className="testimonial__text">&ldquo;{t.text}&rdquo;</p>

          <div className="testimonial__author">
            <img src={t.image} alt={t.name} />
            <div>
              <h3>{t.name}</h3>
              <p>{t.role}</p>
            </div>
          </div>

          <div className="testimonial__controls">
            <button aria-label="Previous testimonial" onClick={prev}>
              <HiChevronLeft size={20} />
            </button>
            <div className="testimonial__dots">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  className={`testimonial__dot ${i === index ? "is-active" : ""}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button aria-label="Next testimonial" onClick={next}>
              <HiChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
