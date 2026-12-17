import type { CSSProperties } from 'react';
import { findProject, projects } from '../data/projects';
import { Blocks } from '../components/Blocks';
import { IslandArt } from '../components/IslandArt';
import { useReveal } from '../lib/reveal';

export function ProjectPage({ slug }: { slug: string }) {
  const p = findProject(slug)!;
  const i = projects.indexOf(p);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const root = useReveal<HTMLElement>(slug);
  const vars = { '--pbg': p.theme.bg, '--pink': p.theme.ink, '--pmuted': p.theme.muted, '--pacc': p.theme.accent, '--pcard': p.theme.card } as CSSProperties;

  const meta: [string, string][] = [
    ['Año', p.year ?? ''],
    ['Contexto', p.context ?? ''],
    ['Disciplinas', p.disciplines.join(', ')],
    ['Rol', p.role ?? (p.team ? 'Trabajo en equipo' : '')],
    ['Herramientas', p.tools?.join(', ') ?? ''],
  ].filter(([, v]) => v) as [string, string][];

  return (
    <main className={`project theme-${p.slug}`} style={vars} id="contenido" tabIndex={-1} ref={root}>
      <section className="p-hero">
        <nav className="crumbs" aria-label="Estás aquí">
          <a href="#inicio">Home</a> <span aria-hidden="true">/</span> <a href="#proyectos">Projects</a> <span aria-hidden="true">/</span> <span aria-current="page">{p.islandName}</span>
        </nav>
        <div className="p-hero-grid">
          <div className="p-hero-txt">
            <p className="kicker">{String(i + 1).padStart(2, '0')} · {p.islandName}</p>
            <h1>{p.title}</h1>
            <p className="p-sub">{p.subtitle}</p>
            <p className="p-summary">{p.summary}</p>
          </div>
          <div className="p-hero-art">
            <IslandArt kind={p.island.kind} className="float" />
          </div>
        </div>
        <dl className="p-meta">
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          {p.purpose && (
            <div className="p-meta-wide">
              <dt>Finalidad</dt>
              <dd>{p.purpose}</dd>
            </div>
          )}
        </dl>
      </section>

      <Blocks blocks={p.blocks} title={p.title} />

      <nav className="p-next" aria-label="Más proyectos">
        <a href={`#${prev.slug}`} className="pn pn-prev">
          <IslandArt kind={prev.island.kind} />
          <span><small>← Isla anterior</small><strong>{prev.title}</strong></span>
        </a>
        <a href="#proyectos" className="pn pn-home">
          <span><small>Volver al</small><strong>Archipiélago</strong></span>
        </a>
        <a href={`#${next.slug}`} className="pn pn-next">
          <span><small>Isla siguiente →</small><strong>{next.title}</strong></span>
          <IslandArt kind={next.island.kind} />
        </a>
      </nav>
    </main>
  );
}
