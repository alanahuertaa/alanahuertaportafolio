import { useState } from 'react';
import { site } from '../data/site';
import { Img } from '../components/Img';
import { IslandArt } from '../components/IslandArt';
import { Lightbox } from '../components/Lightbox';

import { useReveal } from '../lib/reveal';

export function About() {
  const root = useReveal<HTMLElement>();
  const [cv, setCv] = useState(false);

  return (
    <main className="about" id="contenido" tabIndex={-1} ref={root}>
      <section className="a-hero">
        <nav className="crumbs" aria-label="Estás aquí">
          <a href="#inicio">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">About</span>
        </nav>
        <div className="a-hero-grid">
          <div className="a-hero-txt">
            <p className="kicker">About · Isla</p>
            <h1>Hola, soy <span className="script">Alana</span>.</h1>
            {site.about.map((p) => <p key={p} className="a-p">{p}</p>)}
            <p className="a-p">{site.objective}</p>
            <div className="intro-cta">
              <a className="btn btn-solid" href="#contacto">Contactar</a>
              <button className="btn btn-ghost" onClick={() => setCv(true)}>Ver CV</button>
            </div>
          </div>
          <div className="a-portrait">
            <Img k={site.portrait} alt="Retrato de Alana María Huerta" sizes="(max-width: 760px) 100vw, 700px" eager />
            <IslandArt kind="about" className="a-island float" />
          </div>
        </div>
      </section>

      <section className="a-manifesto reveal">
        <p>{site.tagline}</p>
      </section>

      <section className="a-sec reveal" aria-labelledby="como">
        <p className="kicker">Mi manera de trabajar</p>
        <h2 id="como">Retarme, con intención, para crecer</h2>
        <div className="a-process">
          {site.process.map((s, i) => (
            <article key={s.title}>
              <span className="a-n">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="a-sec reveal" aria-labelledby="skills">
        <p className="kicker">Perfil creativo</p>
        <h2 id="skills">Disciplinas, herramientas y habilidades</h2>
        <div className="a-skills">
          <div className="a-box a-box-wide">
            <h3>Disciplinas</h3>
            <ul className="chips">{site.disciplines.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
          {site.tools.map((g) => (
            <div key={g.group} className="a-box">
              <h3>{g.group}</h3>
              <ul className="chips chips-tools">{g.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          ))}
          <div className="a-box a-box-wide">
            <h3>Habilidades</h3>
            <ul className="chips chips-soft">{site.skills.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div className="a-box">
            <h3>Idiomas</h3>
            <ul className="langs">
              {site.languages.map((l) => (
                <li key={l.name}><span>{l.name}</span><span>{l.level}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="a-sec reveal" aria-labelledby="tray">
        <p className="kicker">Trayectoria</p>
        <h2 id="tray">Formación y experiencia</h2>
        <div className="a-timeline">
          <div>
            <h3>Formación</h3>
            <ol className="tl">
              {site.education.map((e) => (
                <li key={e.title}>
                  <span className="tl-y">{e.years}</span>
                  <strong>{e.title}</strong>
                  <span>{e.place}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3>Experiencia e impacto</h3>
            <ol className="tl">
              {site.experience.map((e) => (
                <li key={e.org + e.years}>
                  <span className="tl-y">{e.years}</span>
                  <strong>{e.role} · {e.org}</strong>
                  <span>{e.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="a-cta reveal">
        <h2 className="script">¿Creamos algo juntos?</h2>
        <a className="btn btn-solid" href="#contacto">Ir a contacto</a>
      </section>

      {cv && (
        <Lightbox k={site.cv} alt="Currículum de Alana María Huerta Torres" onClose={() => setCv(false)}>
          <a className="btn btn-solid lb-dl" href="CV-Alana-Huerta.png" download="CV-Alana-Huerta.png" target="_blank" rel="noreferrer">Descargar CV</a>
        </Lightbox>
      )}
    </main>
  );
}
