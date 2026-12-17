// Pantalla del universo: HOME (vista general) y PROJECTS (archipiélago).
// Escritorio/tablet → escena 3D explorable. Móvil o sin WebGL → recorrido vertical.
import { lazy, Suspense, useEffect, useState } from 'react';
import { projects } from '../data/projects';
import { site } from '../data/site';
import { go, hasWebGL, useMedia } from '../lib/router';
import { Img } from '../components/Img';
import { MobileWorld } from './MobileWorld';

const World3D = lazy(() => import('../world/World3D'));

export function WorldScreen({ focus, reduced }: { focus: 'home' | 'projects'; reduced: boolean }) {
  const narrow = useMedia('(max-width: 760px)');
  const [gl] = useState(hasWebGL);
  const [hover, setHover] = useState<string | null>(null);
  const [listHover, setListHover] = useState<string | null>(null);
  const use3D = !narrow && gl;
  useEffect(() => {
    if (!use3D) return;
    document.documentElement.classList.add('is-world');
    return () => document.documentElement.classList.remove('is-world');
  }, [use3D]);

  
  if (!use3D) return <MobileWorld focus={focus} />;

  const hot = hover ?? listHover;
  const hotProject = projects.find((p) => p.slug === hot);

  return (
    <main className={`world world-${focus}`} id="contenido" tabIndex={-1}>
      <h1 className="sr-only">{focus === 'home' ? `${site.name}, portafolio de diseño gráfico` : 'Proyectos: archipiélago creativo'}</h1>
      <div className="sky" aria-hidden="true" />
      <Suspense fallback={<div className="world-loading">Elevando las islas…</div>}>
        <div className="world-stage" aria-hidden="true">
          <World3D focus={focus} reduced={reduced} highlight={listHover} onHover={setHover} onSelect={(h) => go(h)} />
        </div>
      </Suspense>

      {focus === 'home' ? (
        <section className="intro-card" aria-label="Presentación">
          <div className="intro-head">
            <Img k={site.portrait} alt="Retrato de Alana Huerta" sizes="72px" className="intro-face" eager />
            <div>
              <p className="intro-role">{site.role} · {site.location}</p>
              <p className="intro-name">{site.name}</p>
            </div>
          </div>
          <p className="intro-text">{site.intro}</p>
          <div className="intro-cta">
            <a className="btn btn-solid" href="#proyectos">Comenzar a explorar</a>
            <a className="btn btn-ghost" href="#contacto">Conocerme</a>
          </div>
        </section>
      ) : (
        <section className="arch-panel" aria-labelledby="arch-title">
          <p className="kicker">Archipiélago creativo</p>
          <h2 id="arch-title">Proyectos</h2>
          <p className="arch-lead">Cada isla guarda un proyecto. Elige una en el mapa o en esta lista.</p>
          <ol className="arch-list">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <a
                  href={`#${p.slug}`}
                  className={hot === p.slug ? 'is-hot' : undefined}
                  onMouseEnter={() => setListHover(p.slug)}
                  onMouseLeave={() => setListHover(null)}
                  onFocus={() => setListHover(p.slug)}
                  onBlur={() => setListHover(null)}
                >
                  <span className="arch-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="arch-t">
                    <strong>{p.title}</strong>
                    <span>{p.islandName}{p.year ? ` · ${p.year}` : ''}</span>
                  </span>
                  <span className="arch-arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ol>
          <a className="arch-back" href="#inicio">← Volver a la isla principal</a>
        </section>
      )}

      <div className="world-hud" aria-hidden="true">
        <span className="hud-where">
          <span className="dot" />
          {hotProject ? `${hotProject.islandName} · ${hotProject.subtitle}` : focus === 'home' ? 'Estás en la isla principal' : 'Estás en el archipiélago de proyectos'}
        </span>
        <span className="hud-hint">Arrastra para recorrer · rueda para acercarte · clic en una isla para entrar</span>
      </div>
      <TitlePlate focus={focus} />
    </main>
  );
}

function TitlePlate({ focus }: { focus: 'home' | 'projects' }) {
  const [on, setOn] = useState(true);
  useEffect(() => {
    setOn(true);
    const t = setTimeout(() => setOn(false), 2600);
    return () => clearTimeout(t);
  }, [focus]);
  return (
    <p className={`title-plate${on ? ' is-on' : ''}`} aria-hidden="true">
      Bienvenido
    </p>
  );
}
