import { contact, site } from '../content';
import Reveal from './Reveal';

/** About: photo placeholder, bio, and key facts. */
export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6">
      <div className="grid items-start gap-10 md:grid-cols-[2fr_3fr]">
        <Reveal>
          {/* Photo placeholder — replace with a real photo in /public and an <img> here. */}
          <div
            className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl text-white shadow-xl shadow-accent/25"
            style={{ background: 'linear-gradient(160deg, #1747e8, #38bdf8 55%, #6366f1)' }}
          >
            <span aria-hidden="true" className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[16px] border-white/15" />
            <span aria-hidden="true" className="absolute -bottom-14 -left-10 h-48 w-48 rounded-full border-[16px] border-white/10" />
            <span aria-hidden="true" className="absolute left-3 top-3 h-6 w-6 border-l-4 border-t-4 border-white/85" />
            <span aria-hidden="true" className="absolute right-3 top-3 h-6 w-6 border-r-4 border-t-4 border-white/85" />
            <span aria-hidden="true" className="absolute bottom-3 left-3 h-6 w-6 border-b-4 border-l-4 border-white/85" />
            <span aria-hidden="true" className="absolute bottom-3 right-3 h-6 w-6 border-b-4 border-r-4 border-white/85" />
            <div className="relative px-6 text-center">
              <span className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest">
                <span className="rec-dot inline-block h-3 w-3 rounded-full bg-red-500" aria-hidden="true" />
                REC
              </span>
              <p className="mt-3 font-display text-3xl font-extrabold">{site.name}</p>
              <p className="mt-1 text-sm text-white/85">Photo coming soon</p>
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
    </section>
  );
}
