import { useState } from 'react';
import type { FormEvent } from 'react';
import { contact, services, site } from '../content';
import { quoteWhatsAppUrl } from '../utils';
import { WhatsAppIcon } from './icons';
import Reveal from './Reveal';

const CURRENT_YEAR = new Date().getFullYear();

const inputClass =
  'min-h-11 w-full rounded-xl border border-line bg-surface px-4 py-2 text-ink placeholder:text-muted';

/** Contact links + a quote form that hands off to WhatsApp (no server). */
export default function Contact() {
  const [name, setName] = useState('');
  const [eventType, setEventType] = useState('');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const url = quoteWhatsAppUrl({ name, eventType, date, message });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const linkClass =
    'flex min-h-11 items-center gap-2 font-medium text-accent-text underline underline-offset-4';

  return (
    <>
      <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6">
        <Reveal>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Get a quote</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Tell Lynx about your event and you'll be taken straight to WhatsApp with your message
            ready to send.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <Reveal>
            <h3 className="font-display text-xl font-semibold">Contact</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a href={`https://wa.me/${contact.whatsappNumber}`} target="_blank" rel="noreferrer" className={linkClass}>
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp: {contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className={linkClass}>
                  Email: {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.instagramUrl} target="_blank" rel="noreferrer" className={linkClass}>
                  Instagram: {contact.instagramLabel}
                </a>
              </li>
              <li>
                <a href={contact.tiktokUrl} target="_blank" rel="noreferrer" className={linkClass}>
                  TikTok: {contact.tiktokLabel}
                </a>
              </li>
              <li>
                <a href={contact.notionUrl} target="_blank" rel="noreferrer" className={linkClass}>
                  Full portfolio on Notion
                </a>
              </li>
            </ul>
            <p className="mt-4 text-sm text-muted">Based in {site.location} — remote and on-location.</p>
          </Reveal>

          <Reveal>
            <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-line bg-surface p-5">
              <div>
                <label htmlFor="quote-name" className="mb-1 block text-sm font-semibold">
                  Your name
                </label>
                <input
                  id="quote-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="e.g. Adaeze"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="quote-type" className="mb-1 block text-sm font-semibold">
                  Event type
                </label>
                <select
                  id="quote-type"
                  name="eventType"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select an event type</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="quote-date" className="mb-1 block text-sm font-semibold">
                  Event date
                </label>
                <input
                  id="quote-date"
                  name="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="quote-message" className="mb-1 block text-sm font-semibold">
                  Message
                </label>
                <textarea
                  id="quote-message"
                  name="message"
                  rows={4}
                  placeholder="Tell Lynx a little about what you need…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 font-semibold text-accent-ink hover:opacity-90"
              >
                <WhatsAppIcon className="h-5 w-5" /> Send via WhatsApp
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-1 px-4 py-8 text-center sm:px-6">
          <p className="font-display font-bold">
            {site.name}<span className="text-accent">.</span>
          </p>
          <p className="text-sm text-muted">{site.tagline}</p>
          <p className="text-xs text-muted">
            © {CURRENT_YEAR} {site.name} — {site.role}
          </p>
        </div>
      </footer>
    </>
  );
}
