import { useRef, useState } from 'react';
import { testimonials } from '../content';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';
import Reveal from './Reveal';

/**
 * Swipeable testimonials carousel.
 * Hidden entirely while the testimonials array in content.ts is empty (AGENT.md).
 */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);

  if (testimonials.length === 0) return null;

  const go = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);
  const current = testimonials[index];

  return (
    <section aria-label="Testimonials" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold">Kind words</h2>
        </Reveal>

        <div
          className="relative mt-8"
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <blockquote className="rounded-2xl border border-line bg-bg px-6 py-8 text-center sm:px-10">
            <p className="font-display text-xl leading-relaxed sm:text-2xl" aria-live="polite">
              “{current.quote}”
            </p>
            <footer className="mt-4 text-sm text-muted">
              <span className="font-semibold text-ink">{current.name}</span> — {current.role}
            </footer>
          </blockquote>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg hover:bg-accent-soft"
            >
              <ChevronLeftIcon />
            </button>
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial from ${t.name}`}
                aria-current={i === index}
                className={`h-11 w-3 rounded-full ${i === index ? 'bg-accent' : 'bg-line'}`}
              >
                <span className="sr-only">{t.name}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg hover:bg-accent-soft"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
