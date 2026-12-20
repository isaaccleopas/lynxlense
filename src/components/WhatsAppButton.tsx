import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { whatsappUrl } from '../utils';
import { WhatsAppIcon } from './icons';

/** Floating WhatsApp button that appears after scrolling past the hero. */
export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const button = (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-ink shadow-lg hover:opacity-90"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );

  return (
    <div className="fixed bottom-24 right-4 z-40 sm:bottom-6 sm:right-6">
      {reduce ? (
        visible && button
      ) : (
        <AnimatePresence>
          {visible && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 12 }}
              transition={{ duration: 0.2 }}
            >
              {button}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
