// Pasaporte interactivo: un libro que se abre y pasa sus páginas en 3D.
// Cada imagen de `spreads` es una doble página (izquierda + derecha).
import { useCallback, useEffect, useRef, useState } from 'react';
import { src } from '../lib/media';

type Props = { spreads: string[]; title?: string; labels?: string[] };

function Half({ k, side }: { k: string; side: 'l' | 'r' }) {
  return <img className={`pp-half pp-${side}`} src={src(k, 2000)} alt="" draggable={false} loading="lazy" />;
}

export function Passport({ spreads, title = 'Pasaporte São Paulo', labels = [] }: Props) {
  const n = spreads.length;
  const leaves = n + 1; // portada + una hoja por doble página
  const [flipped, setFlipped] = useState(0); // hojas ya pasadas (0 = cerrado)
  const root = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);

  const next = useCallback(() => setFlipped((f) => Math.min(leaves, f + 1)), [leaves]);
  const prev = useCallback(() => setFlipped((f) => Math.max(0, f - 1)), []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    };
    el.addEventListener('keydown', onKey);
    return () => el.removeEventListener('keydown', onKey);
  }, [next, prev]);

  const status =
    flipped === 0 ? 'Portada' : flipped === leaves ? 'Contraportada' : `${labels[flipped - 1] ?? 'Página'} · ${flipped} de ${n}`;
  const state = flipped === 0 ? 'is-closed' : flipped === leaves ? 'is-end' : 'is-open';

  return (
    <div className="pp" ref={root} tabIndex={0} role="group" aria-roledescription="libro interactivo" aria-label={`${title}. Usa las flechas para pasar las páginas.`}>
      <div
        className={`pp-stage ${state}`}
        onPointerDown={(e) => (drag.current = e.clientX)}
        onPointerUp={(e) => {
          if (drag.current === null) return;
          const dx = e.clientX - drag.current;
          drag.current = null;
          if (Math.abs(dx) > 40) return dx < 0 ? next() : prev();
          const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
          (e.clientX - r.left > r.width / 2 ? next : prev)();
        }}
      >
        <div className="pp-book">
          {Array.from({ length: leaves }, (_, i) => {
            const isFlipped = i < flipped;
            const z = isFlipped ? i + 1 : leaves - i;
            return (
              <div key={i} className={`pp-leaf${isFlipped ? ' is-flipped' : ''}`} style={{ zIndex: z }} aria-hidden="true">
                <div className="pp-face pp-front">
                  {i === 0 ? (
                    <div className="pp-cover">
                      <span className="pp-cover-t">PASAPORTE<br />SÃO PAULO</span>
                      <span className="pp-cover-hint">Toca para abrir</span>
                    </div>
                  ) : (
                    <Half k={spreads[i - 1]} side="r" />
                  )}
                </div>
                <div className="pp-face pp-back">
                  {i < n ? <Half k={spreads[i]} side="l" /> : <div className="pp-cover pp-backcover"><span className="pp-cover-mini">Click Paulista</span></div>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="pp-ctrl">
        <button className="pp-btn" onClick={prev} disabled={flipped === 0} aria-label="Página anterior">←</button>
        <p className="pp-status" aria-live="polite">{status}</p>
        <button className="pp-btn" onClick={next} disabled={flipped === leaves} aria-label={flipped === 0 ? 'Abrir pasaporte' : 'Página siguiente'}>→</button>
      </div>
      <ol className="pp-dots" aria-label="Ir a una página">
        {Array.from({ length: leaves + 1 }, (_, i) => (
          <li key={i}>
            <button className={i === flipped ? 'is-on' : undefined} onClick={() => setFlipped(i)} aria-label={i === 0 ? 'Portada' : i === leaves ? 'Contraportada' : labels[i - 1] ?? `Página ${i}`} />
          </li>
        ))}
      </ol>
    </div>
  );
}
