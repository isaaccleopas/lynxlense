import { useEffect, useRef, useState } from 'react';
import type { Project } from '../content';
import { directVideoUrl, embedUrl, projectGradient } from '../utils';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './icons';

/**
 * Video player for one project. Primary: native <video> fed by the Drive
 * file directly — object-contain means the whole frame always shows, never
 * cropped, landscape or portrait, with native controls. If the device can't
 * decode the source codec (e.g. HEVC on some desktops), falls back to the
 * Google Drive embed player. Keyed by project id by the parent so state
 * resets on navigation.
 */
function Player({ project, embed }: { project: Project; embed: string }) {
  const [useEmbed, setUseEmbed] = useState(false);
  const direct = project.videoUrl ? directVideoUrl(project.videoUrl) : null;
  const isPortrait = project.aspect === '9 / 16';

  if (useEmbed || !direct) {
    return (
      <iframe
        className="relative aspect-video w-full rounded-lg bg-black"
        src={embed}
        title={project.title}
        allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-lg bg-black ${
        isPortrait ? 'mx-auto aspect-[9/16] max-h-[78vh] max-w-[405px]' : 'aspect-video'
      }`}
    >
      <video
        className="absolute inset-0 h-full w-full object-contain"
        src={direct}
        poster={project.thumbnail ?? undefined}
        controls
        playsInline
        preload="metadata"
        onError={() => setUseEmbed(true)}
      />
    </div>
  );
}

interface LightboxProps {
  /** Openable projects (photo folders are excluded — they link out instead). */
  projects: Project[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/**
 * Full-screen lightbox: arrow + swipe navigation, Esc/backdrop close,
 * focus trap with focus restored to the invoking card on close.
 */
export default function Lightbox({ projects, index, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const project = projects[index];
  const embed = project?.videoUrl ? embedUrl(project.videoUrl) : null;
  const isPortrait = project?.aspect === '9 / 16';
  const [glowFrom, glowTo] = project ? projectGradient(project) : ['#1747e8', '#38bdf8'];

  const go = (dir: 1 | -1) =>
    onNavigate((index + dir + projects.length) % projects.length);
  // Latest navigation callback, so the key handler never uses a stale index.
  const goRef = useRef(go);
  useEffect(() => {
    goRef.current = go;
  });

  // Focus management + scroll lock + key handling.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') goRef.current(1);
      if (event.key === 'ArrowLeft') goRef.current(-1);
      if (event.key === 'Tab') {
        // Simple focus trap: cycle through focusable elements in the dialog.
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button, a[href], iframe, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects.length, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      ref={dialogRef}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
      >
        <CloseIcon />
      </button>

      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous project"
        className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-4"
      >
        <ChevronLeftIcon />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next project"
        className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-4"
      >
        <ChevronRightIcon />
      </button>

      <div
        className="relative w-full max-w-4xl"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {/* Ambient glow in the project's gradient colour. */}
        <div
          aria-hidden="true"
          className="absolute -inset-4 -z-10 rounded-[2rem] opacity-60 blur-2xl"
          style={{ background: `linear-gradient(135deg, ${glowFrom}, ${glowTo})` }}
        />
        {embed ? (
          <Player key={project.id} project={project} embed={embed} />
        ) : (
          <div
            className={`relative flex w-full flex-col items-center justify-center gap-3 rounded-lg bg-surface px-6 text-center ${
              isPortrait ? 'mx-auto aspect-[9/16] max-h-[76vh] max-w-sm' : 'aspect-video'
            }`}
          >
            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
              <span className="rec-dot inline-block h-3 w-3 rounded-full bg-red-600" aria-hidden="true" />
              REC
            </span>
            <p className="font-display text-2xl font-semibold">Video coming soon</p>
            <p className="max-w-md text-sm text-muted">{project.description}</p>
          </div>
        )}
        <div className="mt-4 text-center text-white">
          <h3 className="font-display text-xl font-semibold">{project.title}</h3>
          <p className="mt-1 text-sm text-white/80">{project.description}</p>
          {embed && <p className="mt-1 text-xs text-white/60">Tap the player to play</p>}
          <p className="mt-2 text-xs text-white/60" aria-live="polite">
            {index + 1} / {projects.length}
          </p>
        </div>
      </div>
    </div>
  );
}
