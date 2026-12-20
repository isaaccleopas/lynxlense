import { whatsappUrl } from '../utils';
import { WhatsAppIcon } from './icons';

/** Sticky bottom action bar shown on mobile only. */
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden">
      <div className="grid grid-cols-2">
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-14 items-center justify-center gap-2 font-semibold text-ink"
        >
          <WhatsAppIcon className="h-5 w-5 text-accent" /> WhatsApp
        </a>
        <a
          href="#contact"
          className="flex min-h-14 items-center justify-center bg-accent font-semibold text-accent-ink"
        >
          Get a quote
        </a>
      </div>
    </div>
  );
}
