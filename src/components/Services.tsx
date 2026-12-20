import { services, site } from '../content';
import type { CategoryId } from '../content';
import { categoryGradients, whatsappUrl } from '../utils';
import { WhatsAppIcon } from './icons';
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

/** Services grid with per-service quote notes, plus one strong booking CTA band. */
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
                <p className="mt-4 text-sm font-semibold text-accent-text">{service.priceNote}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-accent via-sky-500 to-indigo-600 p-7 text-white shadow-xl shadow-accent/30 sm:p-9">
            {/* Lynx silhouette backdrop, right side (desktop); fades under the gradient. */}
            <div aria-hidden="true" className="absolute inset-0 hidden sm:block">
              <img
                src={site.behindLensPhoto}
                alt=""
                className="h-full w-full object-cover object-[78%_35%]"
                loading="lazy"
              />
              <span className="absolute inset-0 bg-gradient-to-r from-accent via-[rgba(23,71,232,0.5)] to-[rgba(23,71,232,0.12)]" />
              <span className="absolute inset-0 bg-gradient-to-t from-[rgba(23,71,232,0.4)] to-transparent" />
            </div>
            <span aria-hidden="true" className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full border-[16px] border-white/10" />
            <div className="relative flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold sm:text-3xl">{site.ctaBand.title}</h3>
                <p className="mt-2 max-w-xl text-white/85">{site.ctaBand.text}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-11 items-center gap-2 rounded-full bg-white px-6 font-semibold text-[#1747e8] shadow-lg transition hover:opacity-90"
                >
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp Lynx
                </a>
                <a
                  href="#contact"
                  className="flex min-h-11 items-center rounded-full border border-white/70 px-6 font-semibold text-white transition hover:bg-white/10"
                >
                  Get a quote
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
