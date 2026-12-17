import { useEffect, useState } from 'react';
import { useMedia, useRoute, type Route } from './lib/router';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { WorldScreen } from './pages/WorldScreen';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { ProjectPage } from './pages/ProjectPage';
import { findProject } from './data/projects';
import { site } from './data/site';

const DARK = new Set(['neon-night-run', 'fontea', 'hilo-adventure']);

function titleOf(r: Route) {
  if (r.name === 'about') return `About · ${site.name}`;
  if (r.name === 'projects') return `Projects · ${site.name}`;
  if (r.name === 'contact') return `Contacto · ${site.name}`;
  if (r.name === 'project') return `${findProject(r.slug)!.title} · ${site.name}`;
  return `${site.name} · Portafolio`;
}

export default function App() {
  const route = useRoute();
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const [shown, setShown] = useState(route);
  const [veil, setVeil] = useState(false);

  // Transición entre escenarios: una cortina de nubes cubre el cambio.
  useEffect(() => {
    const worldToWorld = (route.name === 'home' || route.name === 'projects') && (shown.name === 'home' || shown.name === 'projects');
    if (reduced || worldToWorld || JSON.stringify(route) === JSON.stringify(shown)) {
      setShown(route);
      return;
    }
    setVeil(true);
    const t = setTimeout(() => {
      setShown(route);
      window.scrollTo(0, 0);
      requestAnimationFrame(() => setVeil(false));
    }, 420);
    return () => clearTimeout(t);
  }, [route]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    document.title = titleOf(shown);
    if (shown.name !== 'home' && shown.name !== 'projects') document.getElementById('contenido')?.focus({ preventScroll: true });
  }, [shown]);

  const isWorld = shown.name === 'home' || shown.name === 'projects' || shown.name === 'notfound';
  const tone = shown.name === 'project' && DARK.has(shown.slug) ? 'dark' : 'light';

  return (
    <>
      <a className="skip" href="#contenido" onClick={(e) => { e.preventDefault(); document.getElementById('contenido')?.focus(); }}>Saltar al contenido</a>
      <Nav route={shown} tone={tone} />
      {isWorld && <WorldScreen focus={shown.name === 'projects' ? 'projects' : 'home'} reduced={reduced} />}
      {shown.name === 'about' && <About />}
      {shown.name === 'contact' && <Contact />}
      {shown.name === 'project' && <ProjectPage key={shown.slug} slug={shown.slug} />}
      {!isWorld && <Footer />}
      <div className={`veil${veil ? ' is-on' : ''}`} aria-hidden="true" />
    </>
  );
}
