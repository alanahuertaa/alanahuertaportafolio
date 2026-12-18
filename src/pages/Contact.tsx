import { useState } from 'react';
import { site } from '../data/site';
import { Img } from '../components/Img';
import { IslandArt } from '../components/IslandArt';
import { Lightbox } from '../components/Lightbox';
import { useReveal } from '../lib/reveal';

export function Contact() {
  const root = useReveal<HTMLElement>();
  const [cv, setCv] = useState(false);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  const ig = site.socials.find((s) => s.label === 'Instagram')!;
  const others = site.socials.filter((s) => s.label !== 'Instagram');

  return (
    <main className="contact" id="contenido" tabIndex={-1} ref={root}>
      <section className="c-hero">
        <nav className="crumbs" aria-label="Estás aquí">
          <a href="#inicio">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">Contacto</span>
        </nav>
        <div className="c-hero-grid">
          <div>
            <p className="kicker">Contacto · Isla mirador</p>
            <h1 className="script">Hablemos.</h1>
            <p className="c-lead">Estoy abierta a proyectos, colaboraciones y prácticas. Escríbeme y te respondo lo antes posible.</p>
            <div className="c-mail">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <div className="intro-cta">
                <a className="btn btn-solid" href={`mailto:${site.email}`}>Escribirme</a>
                <button className="btn btn-ghost" onClick={copy}>{copied ? 'Copiado ✓' : 'Copiar email'}</button>
              </div>
            </div>
            <p className="c-loc">{site.location}</p>
          </div>
          <IslandArt kind="about" className="c-island float" />
        </div>
      </section>

      <section className="c-grid" aria-label="Redes y CV">
        <a className="c-card c-ig reveal" href={ig.url} target="_blank" rel="noreferrer">
          <div>
            <p className="kicker">Instagram</p>
            <h2>{ig.handle}</h2>
            <span className="c-go">Abrir perfil →</span>
          </div>
          <Img k={site.instagramQr} alt="Código QR de Instagram @alanahuertaa" sizes="180px" className="c-qr" />
        </a>
        {others.map((s) => (
          <a key={s.label} className="c-card reveal" href={s.url} target="_blank" rel="noreferrer">
            <p className="kicker">{s.label}</p>
            <h2>{s.handle}</h2>
            <span className="c-go">Abrir perfil →</span>
          </a>
        ))}
        <div className="c-card c-cv reveal">
          <button className="c-cv-thumb" onClick={() => setCv(true)} aria-label="Ver CV ampliado">
            <Img k={site.cv} alt="" sizes="160px" />
          </button>
          <div>
            <p className="kicker">Currículum</p>
            <h2>CV</h2>
            <div className="intro-cta">
              <button className="btn btn-solid" onClick={() => setCv(true)}>Ver CV</button>
              <a className="btn btn-ghost" href="CV-Alana-Huerta.png" download="CV-Alana-Huerta.png" target="_blank" rel="noreferrer">Descargar</a>
            </div>
          </div>
        </div>
      </section>

      {cv && (
        <Lightbox k={site.cv} alt="Currículum de Alana María Huerta Torres" onClose={() => setCv(false)}>
          <a className="btn btn-solid lb-dl" href="CV-Alana-Huerta.png" download="CV-Alana-Huerta.png" target="_blank" rel="noreferrer">Descargar CV</a>
        </Lightbox>
      )}
    </main>
  );
}
