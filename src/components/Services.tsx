import { services } from '../content';
import type { CategoryId } from '../content';
import { categoryGradients } from '../utils';
import Reveal from './Reveal';

/** Gradient accent per service (matched to its work category where one exists). */
const serviceGradients: Record<string, CategoryId> = {
  'weddings-events': 'weddings-events',
  'corporate-ngo': 'corporate-ngo',
  church: 'church',
  'adverts-reels': 'adverts-reels',
  documentaries: 'documentaries',
  'lifestyle-talking-head': 'lifestyle-vlogs',
};

/** Services grid — prices coming soon, quote CTA scrolls to the form. */
export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-y border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <Reveal>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Services</h2>
          <p className="mt-2 max-w-2xl text-muted">
            From weddings to promos, every project gets clear storytelling and polished motion.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Reveal key={service.id}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-bg p-5 pt-0 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-accent/20">
                <span
                  aria-hidden="true"
                  className="-mx-5 mb-4 h-2"
                  style={{
                    background: `linear-gradient(90deg, ${categoryGradients[serviceGradients[service.id] ?? 'corporate-ngo'][0]}, ${categoryGradients[serviceGradients[service.id] ?? 'corporate-ngo'][1]})`,
                  }}
                />
                <h3 className="font-display text-xl font-semibold">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <p className="mt-4 text-sm font-semibold text-accent-text">Prices coming soon</p>
                <a
                  href="#contact"
                  className="mt-3 flex min-h-11 w-fit items-center rounded-full bg-accent px-5 font-semibold text-accent-ink hover:opacity-90"
                >
                  Get a quote
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
