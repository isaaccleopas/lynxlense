import { useState } from 'react';
import type { FormEvent } from 'react';
import { contact, services, site } from '../content';
import { quoteWhatsAppUrl } from '../utils';
import { InstagramIcon, MailIcon, NotionIcon, TikTokIcon, WhatsAppIcon } from './icons';
import type { ComponentType } from 'react';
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

  // Social row: brand logos with links (values live in content.ts `contact`).
  const socials: { label: string; ariaLabel: string; href: string; external?: boolean; Icon: ComponentType<{ className?: string }>; primary?: boolean }[] = [
    {
      label: 'WhatsApp',
      ariaLabel: `Chat on WhatsApp (${contact.whatsappDisplay})`,
      href: `https://wa.me/${contact.whatsappNumber}`,
      external: true,
      Icon: WhatsAppIcon,
      primary: true,
    },
    {
      label: 'Email',
      ariaLabel: `Email ${contact.email}`,
      href: `mailto:${contact.email}`,
      Icon: MailIcon,
    },
    {
      label: 'Instagram',
      ariaLabel: `Instagram ${contact.instagramLabel}`,
      href: contact.instagramUrl,
      external: true,
      Icon: InstagramIcon,
    },
    {
      label: 'TikTok',
      ariaLabel: `TikTok ${contact.tiktokLabel}`,
      href: contact.tiktokUrl,
      external: true,
      Icon: TikTokIcon,
    },
    {
      label: 'Notion',
      ariaLabel: 'Full portfolio on Notion',
      href: contact.notionUrl,
      external: true,
      Icon: NotionIcon,
    },
  ];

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
            <ul className="mt-5 flex flex-wrap gap-4">
              {socials.map(({ label, ariaLabel, href, external, Icon, primary }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={ariaLabel}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group flex min-h-11 min-w-14 flex-col items-center gap-1.5"
                  >
                    <span
                      className={
                        primary
                          ? 'flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-ink shadow-lg shadow-accent/30 transition group-hover:opacity-90'
                          : 'flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface text-accent-text transition group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink'
                      }
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="text-xs font-medium text-muted group-hover:text-ink">{label}</span>
                  </a>
                </li>
              ))}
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
