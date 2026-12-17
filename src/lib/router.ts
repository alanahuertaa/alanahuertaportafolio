import { useEffect, useState } from 'react';

// Navegación por hash simple (#inicio, #about, #proyectos, #<slug-de-proyecto>).
export type Route = { name: 'home' } | { name: 'about' } | { name: 'contact' } | { name: 'projects' } | { name: 'project'; slug: string } | { name: 'notfound' };

import { findProject } from '../data/projects';

export function parse(hash: string): Route {
  const h = hash.replace(/^#/, '');
  if (!h || h === 'inicio') return { name: 'home' };
  if (h === 'about') return { name: 'about' };
  if (h === 'contacto') return { name: 'contact' };
  if (h === 'proyectos') return { name: 'projects' };
  if (findProject(h)) return { name: 'project', slug: h };
  return { name: 'notfound' };
}
export const hrefOf = (r: Route) =>
  r.name === 'home' ? '#inicio' : r.name === 'about' ? '#about' : r.name === 'contact' ? '#contacto' : r.name === 'projects' ? '#proyectos' : r.name === 'project' ? `#${r.slug}` : '#inicio';

export function go(hash: string) {
  if (location.hash === hash) return;
  location.hash = hash;
}

export function useRoute() {
  const [route, setRoute] = useState<Route>(() => parse(location.hash));
  useEffect(() => {
    const on = () => setRoute(parse(location.hash));
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function useMedia(q: string) {
  const [m, setM] = useState(() => matchMedia(q).matches);
  useEffect(() => {
    const mq = matchMedia(q);
    const on = () => setM(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [q]);
  return m;
}

export function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}
