import type { Route } from '../lib/router';
import { url } from '../lib/media';
import { site } from '../data/site';

const LINKS = [
  { hash: '#inicio', label: 'Home', is: (r: Route) => r.name === 'home' },
  { hash: '#about', label: 'About', is: (r: Route) => r.name === 'about' },
  { hash: '#proyectos', label: 'Projects', is: (r: Route) => r.name === 'projects' || r.name === 'project' },
  { hash: '#contacto', label: 'Contacto', is: (r: Route) => r.name === 'contact' },
];

export function Nav({ route, tone }: { route: Route; tone: 'light' | 'dark' }) {
  return (
    <header className={`nav nav-${tone}`}>
      <a className="brand" href="#inicio" aria-label={`${site.name}, inicio`}>
        <span className="mono" style={{ maskImage: `url(${url(site.monogram, 659)})`, WebkitMaskImage: `url(${url(site.monogram, 659)})` }} aria-hidden="true" />
        <span className="brand-name">{site.shortName}</span>
      </a>
      <nav aria-label="Principal">
        <ul>
          {LINKS.map((l) => (
            <li key={l.hash}>
              <a href={l.hash} aria-current={l.is(route) ? 'page' : undefined}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
