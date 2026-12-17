// Bloques editoriales para componer cada página de proyecto con su propio ritmo.
import { useState } from 'react';
import type { Block } from '../data/projects';
import { Img } from './Img';
import { Lightbox } from './Lightbox';
import { Passport } from './Passport';
import { StickerMap } from './StickerMap';
import { LoopVideo } from './LoopVideo';

export function Blocks({ blocks, title }: { blocks: Block[]; title: string }) {
  const [zoom, setZoom] = useState<string | null>(null);
  const alt = (k: string) => `${title}: ${k.split('/')[1].replace(/-/g, ' ')}`;
  const Z = ({ k, sizes }: { k: string; sizes?: string }) => (
    <button className="zoom" onClick={() => setZoom(k)} aria-label="Ver imagen ampliada">
      <Img k={k} alt={alt(k)} sizes={sizes} />
    </button>
  );

  return (
    <div className="blocks">
      {blocks.map((b, i) => {
        switch (b.t) {
          case 'lead':
            return (
              <section key={i} className="b-lead reveal">
                <p className="b-lead-q">{b.text}</p>
                {b.sub && <p className="b-lead-sub">{b.sub}</p>}
              </section>
            );
          case 'text':
            return (
              <section key={i} className="b-text reveal">
                {b.kicker && <p className="kicker">{b.kicker}</p>}
                {b.title && <h3>{b.title}</h3>}
                {b.body.map((p, j) => <p key={j}>{p}</p>)}
              </section>
            );
          case 'full':
            return (
              <figure key={i} className={`b-full reveal ${b.bleed ? 'is-bleed' : ''}`}>
                <Z k={b.img} sizes={b.bleed ? '100vw' : '(max-width: 1200px) 92vw, 1160px'} />
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case 'video':
            return (
              <figure key={i} className="b-full is-bleed b-video reveal">
                <LoopVideo name={b.name} poster={b.poster} label={b.label} />
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case 'pair':
            return (
              <figure key={i} className={`b-pair reveal is-${b.layout ?? 'equal'}`}>
                <div className="b-pair-grid">
                  <Z k={b.imgs[0]} sizes="(max-width: 760px) 92vw, 60vw" />
                  <Z k={b.imgs[1]} sizes="(max-width: 760px) 92vw, 40vw" />
                </div>
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case 'offset':
            return (
              <section key={i} className={`b-offset reveal is-${b.side}`}>
                <div className="b-offset-img"><Z k={b.img} sizes="(max-width: 760px) 92vw, 58vw" /></div>
                <div className="b-offset-txt">
                  {b.kicker && <p className="kicker">{b.kicker}</p>}
                  {b.title && <h3>{b.title}</h3>}
                  {b.body?.map((p, j) => <p key={j}>{p}</p>)}
                </div>
              </section>
            );
          case 'mosaic':
            return (
              <figure key={i} className={`b-mosaic reveal cols-${b.cols ?? 2}`}>
                <div className="b-mosaic-grid">
                  {b.imgs.map((k) => <Z key={k} k={k} sizes="(max-width: 760px) 46vw, 30vw" />)}
                </div>
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case 'strip':
            return (
              <figure key={i} className="b-strip reveal">
                <div className="b-strip-row" tabIndex={0} aria-label="Galería, desliza horizontalmente">
                  {b.imgs.map((k) => <Z key={k} k={k} sizes="(max-width: 760px) 70vw, 380px" />)}
                </div>
                {b.caption && <figcaption>{b.caption} Desliza para ver más →</figcaption>}
              </figure>
            );
          case 'stickers':
            return (
              <section key={i} className="b-stickers reveal">
                <header className="b-stickers-head">
                  {b.kicker && <p className="kicker">{b.kicker}</p>}
                  {b.title && <h3>{b.title}</h3>}
                  {b.body && <p>{b.body}</p>}
                </header>
                <StickerMap mapImg={b.map} />
              </section>
            );
          case 'passport':
            return (
              <figure key={i} className="b-passport reveal">
                <Passport spreads={b.spreads} labels={b.labels} />
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case 'swatches':
            return (
              <section key={i} className="b-swatches reveal">
                <div>
                  {b.title && <h3>{b.title}</h3>}
                  {b.body && <p>{b.body}</p>}
                </div>
                <ul>
                  {b.colors.map((c) => (
                    <li key={c.hex}>
                      <span className="sw" style={{ background: c.hex }} />
                      <strong>{c.name}</strong>
                      <span>{c.hex.toUpperCase()}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          case 'specs':
            return (
              <section key={i} className={`b-specs reveal ${b.flip ? 'is-flip' : ''}`}>
                <div className="b-specs-img"><Z k={b.img} sizes="(max-width: 760px) 92vw, 50vw" /></div>
                <div className="b-specs-txt">
                  {b.kicker && <p className="kicker">{b.kicker}</p>}
                  <h3>{b.title}</h3>
                  {b.body?.map((p, j) => <p key={j}>{p}</p>)}
                  <dl className="ficha">
                    <p className="ficha-t">Ficha técnica</p>
                    {b.items.map(([k, v]) => (
                      <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                    ))}
                  </dl>
                </div>
              </section>
            );
          case 'quote':
            return (
              <blockquote key={i} className="b-quote reveal">
                <p>{b.text}</p>
                {b.cite && <cite>{b.cite}</cite>}
              </blockquote>
            );
          case 'section':
            return (
              <header key={i} className="b-section reveal">
                <p className="kicker">{b.label}</p>
                <h2>{b.title}</h2>
              </header>
            );
          case 'stats':
            return (
              <section key={i} className="b-stats reveal" aria-label="Resultados">
                {b.items.map((s) => (
                  <div key={s.value}>
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </section>
            );
          case 'steps':
            return (
              <section key={i} className="b-steps reveal">
                <h3>{b.title}</h3>
                <ol>
                  {b.items.map((s) => <li key={s}>{s}</li>)}
                </ol>
              </section>
            );
        }
      })}
      {zoom && <Lightbox k={zoom} alt={alt(zoom)} onClose={() => setZoom(null)} />}
    </div>
  );
}
