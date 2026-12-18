// Experiencia móvil: un descenso vertical entre nubes, isla por isla.
import { useEffect, useRef } from 'react';
import { projects } from '../data/projects';
import { site } from '../data/site';
import { IslandArt } from '../components/IslandArt';
import { Img } from '../components/Img';
import { url } from '../lib/media';
import { useReveal } from '../lib/reveal';
import { Footer } from '../components/Footer';

export function MobileWorld({ focus }: { focus: 'home' | 'projects' }) {
  const archRef = useRef<HTMLElement>(null);
  const root = useReveal<HTMLElement>();
  useEffect(() => {
    if (focus === 'projects') archRef.current?.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
  }, [focus]);

  return (
    <main className="mworld" id="contenido" tabIndex={-1} ref={root}>
      <section className="m-hero">
        <div className="m-cloud m-cloud-a" aria-hidden="true" />
        <div className="m-cloud m-cloud-b" aria-hidden="true" />
        <div className="m-hero-art">
          <span className="m-mono" style={{ maskImage: `url(${url(site.monogram, 659)})`, WebkitMaskImage: `url(${url(site.monogram, 659)})` }} aria-hidden="true" />
          <IslandArt kind="home" className="float" />
        </div>
        <p className="kicker">{site.role} · {site.location}</p>
        <h1 className="m-name">{site.name}</h1>
        <p className="m-intro">{site.intro}</p>
        <div className="intro-cta">
          <a className="btn btn-solid" href="#proyectos" onClick={(e) => { if (focus === 'projects') { e.preventDefault(); archRef.current?.scrollIntoView({ behavior: 'smooth' }); } }}>Comenzar a explorar</a>
          <a className="btn btn-ghost" href="#contacto">Conocerme</a>
        </div>
        <p className="m-scroll script" aria-hidden="true">Desliza para descender ↓</p>
      </section>

      <div className="m-path">
        <article className="m-station reveal">
          <a href="#about" className="m-isl" aria-label="Entrar a la isla About">
            <IslandArt kind="about" />
          </a>
          <div className="m-card">
            <p className="kicker">Isla</p>
            <h2>About</h2>
            <p>Quién soy, cómo trabajo, mis herramientas y cómo contactarme.</p>
            <a className="btn btn-solid" href="#about">Entrar</a>
          </div>
        </article>

        <article className="m-station is-right reveal">
          <a href="#contacto" className="m-isl" aria-label="Ir a Contacto">
            <IslandArt kind="home" />
          </a>
          <div className="m-card">
            <p className="kicker">Isla mirador</p>
            <h2>Contacto</h2>
            <p>Email, Instagram, Behance, LinkedIn y CV.</p>
            <a className="btn btn-solid" href="#contacto">Contactar</a>
          </div>
        </article>

        <section className="m-arch" ref={archRef} aria-labelledby="m-arch-t">
          <p className="kicker">Archipiélago creativo</p>
          <h2 id="m-arch-t">Proyectos</h2>
          <p>Cinco islas, cinco proyectos. Toca una isla para entrar.</p>
        </section>

        {projects.map((p, i) => (
          <article key={p.slug} className={`m-station reveal ${i % 2 ? 'is-right' : ''}`}>
            <a href={`#${p.slug}`} className="m-isl" aria-label={`Entrar a ${p.title}`}>
              <IslandArt kind={p.island.kind} />
            </a>
            <div className="m-card">
              <p className="kicker">{String(i + 1).padStart(2, '0')} · {p.islandName}</p>
              <h2>{p.title}</h2>
              <p>{p.subtitle}</p>
              <a href={`#${p.slug}`} className="m-cover" tabIndex={-1} aria-hidden="true">
                <Img k={p.cover} alt="" sizes="(max-width: 760px) 90vw, 400px" />
              </a>
              <a className="btn btn-solid" href={`#${p.slug}`}>Entrar a la isla</a>
            </div>
          </article>
        ))}
      </div>
      <Footer />
    </main>
  );
}
