import { useMemo, useState } from 'react';
import { categories, projects } from '../content';
import type { CategoryId, Project } from '../content';
import { projectGradient } from '../utils';
import { PlayIcon } from './icons';
import Lightbox from './Lightbox';
import Reveal from './Reveal';

type Filter = 'all' | CategoryId;

/**
 * Graphic cover — a per-category gradient with viewfinder marks and a giant
 * index numeral. No thumbnails and no external images; a real corner can be
 * swapped in later via content.ts if ever wanted.
 */
function GraphicCover({ project, index }: { project: Project; index: number }) {
  const [from, to] = projectGradient(project);
  const placeholder = project.kind === 'placeholder';
  return (
    <div
      className="group/cover relative flex aspect-video w-full items-center justify-center overflow-hidden text-white"
      style={{
        background: `linear-gradient(135deg, ${from}, ${to})`,
        filter: placeholder ? 'saturate(0.45)' : undefined,
      }}
    >
      {/* Decorative rings + sheen sweep on hover. */}
      <span aria-hidden="true" className="absolute -right-10 -top-14 h-44 w-44 rounded-full border-[14px] border-white/15 transition-transform duration-500 group-hover/cover:scale-125" />
      <span aria-hidden="true" className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full border-[14px] border-white/10 transition-transform duration-500 group-hover/cover:scale-125" />
      <span aria-hidden="true" className="absolute inset-y-0 -left-2/3 w-1/2 -skew-x-12 bg-white/20 blur-md transition-transform duration-700 group-hover/cover:translate-x-[320%]" />

      <span aria-hidden="true" className="absolute left-3 top-3 h-5 w-5 border-l-[3px] border-t-[3px] border-white/80" />
      <span aria-hidden="true" className="absolute right-3 top-3 h-5 w-5 border-r-[3px] border-t-[3px] border-white/80" />
      <span aria-hidden="true" className="absolute bottom-3 left-3 h-5 w-5 border-b-[3px] border-l-[3px] border-white/80" />
      <span aria-hidden="true" className="absolute bottom-3 right-3 h-5 w-5 border-b-[3px] border-r-[3px] border-white/80" />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 right-3 select-none font-display text-8xl font-extrabold leading-none text-white/25"
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      {project.kind === 'video' && (
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#1747e8] shadow-xl transition-transform duration-300 group-hover/cover:scale-110">
          <PlayIcon className="h-7 w-7" />
        </span>
      )}
      {project.kind === 'photo-folder' && (
        <span className="relative rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#1747e8] shadow-xl">View photos</span>
      )}
      {placeholder && (
        <span className="relative flex items-center gap-2 rounded-full bg-black/30 px-4 py-2 text-sm font-semibold text-white">
          <span className="rec-dot inline-block h-2.5 w-2.5 rounded-full bg-red-500" aria-hidden="true" />
          Coming soon
        </span>
      )}
      {project.featured && (
        <span className="absolute left-1/2 top-3 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#1747e8]">
          Featured
        </span>
      )}
    </div>
  );
}

function categoryLabels(project: Project): string {
  return project.categories
    .map((id) => categories.find((c) => c.id === id)?.label ?? id)
    .join(' · ');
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
            : 'border-line bg-surface text-ink hover:bg-accent-soft'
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

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, i) => (
          <Reveal key={project.id}>
            <article className="group h-full overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-accent/20">
              {project.kind === 'photo-folder' && project.externalUrl ? (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} — open the photo folder on Google Drive`}
                  className="block"
                >
                  <GraphicCover project={project} index={i} />
                </a>
              ) : (
                <button
                  type="button"
                  className="block w-full text-left"
                  aria-label={`Watch ${project.title}`}
                  onClick={() => setLightboxIndex(openable.findIndex((p) => p.id === project.id))}
                >
                  <GraphicCover project={project} index={i} />
                </button>
              )}
              <div className="p-4">
                <h3 className="font-display text-lg font-semibold leading-snug">{project.title}</h3>
                <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-accent-text">
                  {categoryLabels(project)}
                </p>
              </div>
            </article>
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
