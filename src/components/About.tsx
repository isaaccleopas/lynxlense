import { contact, site } from '../content';
import Reveal from './Reveal';

/** About: portrait photo, bio, and key facts. */
export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6">
      <div className="grid items-start gap-10 md:grid-cols-[2fr_3fr]">
        <Reveal>
          {/* Lynx portrait (public/about-lynx.jpg, set via site.aboutPhoto). */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl shadow-accent/25">
            <img
              src={site.aboutPhoto}
              alt="Lynx, videographer in Jos, Plateau State"
              className="absolute inset-0 h-full w-full object-cover object-[50%_18%]"
              loading="lazy"
            />
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/70 to-transparent" />
            <span aria-hidden="true" className="absolute left-3 top-3 h-6 w-6 border-l-4 border-t-4 border-white/85" />
            <span aria-hidden="true" className="absolute right-3 top-3 h-6 w-6 border-r-4 border-t-4 border-white/85" />
            <span aria-hidden="true" className="absolute bottom-3 left-3 h-6 w-6 border-b-4 border-l-4 border-white/85" />
            <span aria-hidden="true" className="absolute bottom-3 right-3 h-6 w-6 border-b-4 border-r-4 border-white/85" />
            <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
              <span className="rec-dot inline-block h-2.5 w-2.5 rounded-full bg-red-500" aria-hidden="true" />
              REC
            </span>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="font-display text-2xl font-extrabold text-white">{site.name}</p>
              <p className="text-sm text-white/80">{site.role}</p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">About Lynx</h2>
          <p className="mt-4 text-base leading-relaxed sm:text-lg">{site.bio}</p>
          <ul className="mt-6 space-y-3">
            {site.facts.map((fact) => (
              <li key={fact} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="h-3.5 w-3.5">
                    <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="font-medium">{fact}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <a
              href={contact.notionUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-accent-text underline underline-offset-4"
            >
              See the full portfolio on Notion
            </a>
          </p>
        </Reveal>
      </div>

      {/* Behind-the-lens banner (silhouette at work). */}
      <Reveal className="mt-10">
        <figure className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-xl shadow-accent/20 sm:aspect-[21/9]">
          <img
            src={site.behindLensPhoto}
            alt="Silhouette of Lynx behind the camera, holding a gimbal"
            className="absolute inset-0 h-full w-full object-cover object-[62%_38%]"
            loading="lazy"
          />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/70 to-transparent" />
          <span aria-hidden="true" className="absolute left-3 top-3 h-6 w-6 border-l-4 border-t-4 border-white/80" />
          <span aria-hidden="true" className="absolute right-3 top-3 h-6 w-6 border-r-4 border-t-4 border-white/80" />
          <span aria-hidden="true" className="absolute bottom-3 left-3 h-6 w-6 border-b-4 border-l-4 border-white/80" />
          <span aria-hidden="true" className="absolute bottom-3 right-3 h-6 w-6 border-b-4 border-r-4 border-white/80" />
          <figcaption className="absolute bottom-0 left-0 p-5 sm:p-7">
            <span className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              {site.behindLens.title}
            </span>
            <span className="mt-1 block text-sm text-white/80">{site.behindLens.text}</span>
          </figcaption>
    </figure>
      </Reveal>
    </section>
  );
}
