import { site } from '../content';
import Reveal from './Reveal';

/** Trust band under the hero. */
export default function TrustBand() {
  return (
    <section aria-label="Trusted by" className="border-y border-line bg-surface">
      <Reveal className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <p className="text-center font-display text-lg font-semibold leading-relaxed sm:text-xl">
          {site.trustBand}
        </p>
      </Reveal>
    </section>
  );
}
