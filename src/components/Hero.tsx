import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { categories, site } from '../content';
import { embedUrl } from '../utils';
import { PlayIcon } from './icons';

/** One viewfinder corner bracket, drawn in on load. */
function Corner({ className, delay }: { className: string; delay: number }) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <span aria-hidden="true" className={`pointer-events-none absolute z-20 h-9 w-9 border-accent ${className}`} />;
  }
  return (
    <motion.span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 h-9 w-9 border-accent ${className}`}
      initial={{ opacity: 0, scale: 1.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.45, ease: 'easeOut' }}
    />
  );
}

/** Hero with the viewfinder-framed, glowing showreel slot (placeholder until a URL is set in content.ts). */
export default function Hero() {
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();
  const embed = site.showreelUrl ? embedUrl(site.showreelUrl) : null;

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.55, ease: 'easeOut' as const },
        };

  const ticker = [...categories.map((c) => c.label), site.tagline];

  return (
    <section id="top" className="overflow-x-clip">
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pt-16">
        <motion.p {...rise(0)} className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-accent-text">
          <span className="rec-dot inline-block h-2.5 w-2.5 rounded-full bg-red-600" aria-hidden="true" />
          {site.role}
        </motion.p>

        <motion.h1
          {...rise(0.08)}
          className="mt-3 font-display text-6xl font-extrabold leading-[0.95] tracking-tight sm:text-8xl"
        >
          {site.name.split('.')[0]}
          <span className="bg-gradient-to-r from-accent via-sky-400 to-indigo-500 bg-clip-text text-transparent">
            .{site.name.split('.')[1]}
          </span>
        </motion.h1>

        <motion.p {...rise(0.16)} className="mt-4 font-display text-2xl font-semibold text-muted sm:text-3xl">
          {site.tagline}
        </motion.p>
        <motion.p {...rise(0.24)} className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">
          {site.specialisation}
        </motion.p>

        <motion.div {...rise(0.32)} className="mt-7 flex flex-wrap gap-3">
          <a
            href="#work"
            className="flex min-h-11 items-center rounded-full bg-accent px-6 font-semibold text-accent-ink shadow-lg shadow-accent/30 transition hover:opacity-90"
          >
            View work
          </a>
          <a
            href="#contact"
            className="flex min-h-11 items-center rounded-full border border-line bg-surface/80 px-6 font-semibold text-ink backdrop-blur transition hover:bg-accent-soft"
          >
            Get a quote
          </a>
        </motion.div>

        {/* Showreel slot framed like a camera viewfinder, with an ambient glow. */}
        <motion.div
          {...rise(0.4)}
          className="relative mt-12"
        >
          <div
            aria-hidden="true"
            className="-inset-6 absolute rounded-[2rem] bg-gradient-to-r from-accent via-sky-400 to-indigo-500 opacity-35 blur-2xl"
          />
          <div className="relative sm:mx-10">
          <Corner className="left-0 top-0 border-l-4 border-t-4" delay={0.5} />
          <Corner className="right-0 top-0 border-r-4 border-t-4" delay={0.58} />
          <Corner className="bottom-0 left-0 border-b-4 border-l-4" delay={0.66} />
          <Corner className="bottom-0 right-0 border-b-4 border-r-4" delay={0.74} />
          <div className="relative aspect-video w-full overflow-hidden bg-surface">
            {embed && playing ? (
              <iframe
                className="h-full w-full"
                src={embed}
                title={`${site.name} showreel`}
                allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            ) : (
              <div className="relative flex h-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-accent-soft via-surface to-accent-soft px-6 text-center">
                <span aria-hidden="true" className="absolute -right-14 -top-16 h-56 w-56 rounded-full border-[18px]" style={{ borderColor: 'rgba(23,71,232,0.14)' }} />
                <span aria-hidden="true" className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full border-[18px]" style={{ borderColor: 'rgba(23,71,232,0.10)' }} />
                <span className="relative z-10 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
                  <span className="rec-dot inline-block h-3 w-3 rounded-full bg-red-600" aria-hidden="true" />
                  REC
                </span>
                {embed ? (
                  <>
                    {site.showreelPoster && (
                      <>
                        {/* Blurred backdrop fill + full-frame contain: nothing cropped. */}
                        <img
                          src={site.showreelPoster}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-70 blur-md"
                        />
                        <img
                          src={site.showreelPoster}
                          alt={`${site.name} showreel still — Praise Sunday dancers`}
                          className="absolute inset-0 h-full w-full object-contain"
                        />
                      </>
                    )}
                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />
                    <button
                      type="button"
                      onClick={() => setPlaying(true)}
                      className="relative z-10 flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 font-semibold text-accent-ink shadow-lg shadow-accent/40 transition hover:opacity-90"
                    >
                      <PlayIcon /> Play showreel
                    </button>
                  </>
                ) : (
                  <p className="relative font-display text-2xl font-bold sm:text-3xl">{site.showreelLabel}</p>
                )}
                <p className={`relative z-10 text-sm ${embed ? 'text-white/90' : 'text-muted'}`}>{site.location}</p>
              </div>
            )}
          </div>
          </div>
        </motion.div>
      </div>

      {/* Category ticker. */}
      <div className="overflow-hidden border-y border-line bg-surface/70 py-3 backdrop-blur" aria-hidden="true">
        <div className={`flex w-max whitespace-nowrap ${reduce ? '' : 'animate-marquee'}`}>
          {[0, 1].map((copy) => (
            <span key={copy} className="flex items-center">
              {ticker.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center font-display text-sm font-bold uppercase tracking-widest text-muted"
                >
                  <span className="px-5">{item}</span>
                  <span className="text-accent">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
