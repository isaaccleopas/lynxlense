import { useMemo, useState } from 'react';
import { categories, projects } from '../content';
import type { CategoryId, Project } from '../content';
import { projectGradient } from '../utils';
import { PlayIcon } from './icons';
import Lightbox from './Lightbox';
import Reveal from './Reveal';

type Filter = 'all' | CategoryId;

function categoryLabels(project: Project): string {
  return project.categories
    .map((id) => categories.find((c) => c.id === id)?.label ?? id)
    .join(' · ');
}

/**
 * Portrait project card. Videos show a real frame extracted from the clip
 * (/public/thumbs, via content.ts `thumbnail`); projects without one fall
 * back to a per-category gradient cover. Title sits over a bottom scrim.
 */
function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const [from, to] = projectGradient(project);
  const isExternal = project.kind === 'photo-folder' && !!project.externalUrl;

  const inner = (
    <>
      {project.thumbnail ? (
        <img
          src={project.thumbnail}
          alt={`${project.title} — video still`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
          style={{
            background: `linear-gradient(150deg, ${from}, ${to})`,
            filter: project.kind === 'placeholder' ? 'saturate(0.5)' : undefined,
          }}
        />
      )}

      {/* Bottom scrim for legible white text over imagery. */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
      />

      <span className="absolute left-3 top-3 rounded-full bg-black/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white backdrop-blur-sm">
        {String(index + 1).padStart(2, '0')}
      </span>
      {project.featured && (
        <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#1747e8]">
          Featured
        </span>
      )}

      {/* Centre affordance (raised on pill cards so it clears the bottom text). */}
      <span
        className={`absolute inset-0 flex ${
          project.kind === 'video'
            ? project.aspect === '16 / 9'
              ? 'items-center justify-end pr-4'
              : 'items-center justify-center pb-[14%]'
            : 'items-start justify-center pt-[16%]'
        }`}
      >
        {project.kind === 'video' && (
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#1747e8] shadow-xl transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12">
            <PlayIcon className="h-6 w-6" />
          </span>
        )}
        {project.kind === 'photo-folder' && (
          <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#1747e8] shadow-xl">
            View photos ↗
          </span>
        )}
        {project.kind === 'placeholder' && (
          <span className="flex items-center gap-2 rounded-full bg-black/40 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
            <span className="rec-dot inline-block h-2.5 w-2.5 rounded-full bg-red-500" aria-hidden="true" />
            Coming soon
          </span>
        )}
      </span>

      <span className="absolute inset-x-0 bottom-0 block p-4">
        <span
          className={`block truncate text-[10px] font-bold uppercase tracking-widest text-sky-300 sm:text-[11px] ${
            project.aspect === '16 / 9' ? 'max-sm:hidden' : ''
          }`}
        >
          {categoryLabels(project)}
        </span>
        <span className="mt-1 block font-display text-base font-bold leading-tight text-white sm:text-lg">
          {project.title}
        </span>
        <span className="mt-1 hidden line-clamp-2 text-[13px] leading-snug text-white/75 sm:block">
          {project.description}
        </span>
      </span>
    </>
  );

  const className =
    'group relative block w-full overflow-hidden rounded-2xl bg-surface text-left shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-accent/25';
  // True source aspect — the frame is shown in full, never cropped.
  const cardStyle = { aspectRatio: project.aspect ?? '4 / 5' };

  return (
    <article>
      {isExternal ? (
        <a
          href={project.externalUrl ?? undefined}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} — open the photo folder on Google Drive`}
          className={className}
          style={cardStyle}
        >
          {inner}
        </a>
      ) : (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Watch ${project.title}`}
          className={className}
          style={cardStyle}
        >
          {inner}
        </button>
      )}
    </article>
  );
}

/** Filterable work grid; tapping a card opens the lightbox (photo folders link out). */
export default function WorkGrid() {
  const [filter, setFilter] = useState<Filter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      filter === 'all'
        ? projects
        : projects.filter((p) => p.categories.includes(filter)),
    [filter],
  );
  // Lightbox navigates only openable projects, preserving grid order.
  const openable = useMemo(
    () => filtered.filter((p) => p.kind !== 'photo-folder'),
    [filtered],
  );

  const filterButton = (value: Filter, label: string) => {
    const active = filter === value;
    return (
      <button
        key={value}
        type="button"
        aria-pressed={active}
        onClick={() => {
          setFilter(value);
          setLightboxIndex(null);
        }}
        className={`flex min-h-11 shrink-0 items-center rounded-full border px-4 text-sm font-medium ${
          active
            ? 'border-accent bg-accent text-accent-ink'
            : 'border-line bg-surface/85 text-ink backdrop-blur hover:bg-accent-soft'
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6">
      <Reveal>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Work</h2>
        <p className="mt-2 max-w-2xl text-muted">
          Events, church highlights, promos, and lifestyle films — tap any project to watch.
        </p>
      </Reveal>

      <div
        className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
        role="group"
        aria-label="Filter projects"
      >
        {filterButton('all', 'All')}
        {categories.map((c) => filterButton(c.id, c.label))}
      </div>

      <div className="mt-6 columns-2 gap-4 sm:gap-5 md:columns-3 xl:columns-4">
        {filtered.map((project, i) => (
          <Reveal key={project.id} className="mb-4 break-inside-avoid sm:mb-5">
            <ProjectCard
              project={project}
              index={i}
              onOpen={() => setLightboxIndex(openable.findIndex((p) => p.id === project.id))}
            />
          </Reveal>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-muted">No projects in this category yet — coming soon.</p>
      )}

      {lightboxIndex !== null && openable.length > 0 && (
        <Lightbox
          projects={openable}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
}
