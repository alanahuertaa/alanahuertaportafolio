// Mapa reverso interactivo: despega los stickers de la hoja y pégalos en su lugar.
// Funciona con ratón, dedo (arrastrar) y teclado/toque (seleccionar y pegar).
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import data from '../data/stickers.json';
import { Img } from './Img';

type St = { id: string; x: number; y: number; w: number; h: number };
const MAP = data.map;
const LIST = data.stickers as St[];
const MAXD = Math.max(...LIST.map((s) => Math.max(s.w, s.h)));
const pct = (v: number, t: number) => `${(v / t) * 100}%`;
const sticker = (id: string) => `stickers/${id}.webp`;
const hole = (id: string) => `stickers/h${id.slice(1)}.webp`;

type Drag = { id: string; px: number; py: number; w: number; h: number; sx: number; sy: number; moved: boolean };

export function StickerMap({ mapImg }: { mapImg: string }) {
  const [placed, setPlaced] = useState<Set<string>>(new Set());
  const [drag, setDrag] = useState<Drag | null>(null);
  const [hot, setHot] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const [msg, setMsg] = useState('');
  const [shake, setShake] = useState<string | null>(null);
  const [pop, setPop] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const done = placed.size === LIST.length;
  const byId = (id: string) => LIST.find((s) => s.id === id)!;

  // ¿Está el punto (pantalla) sobre el lugar correcto del sticker?
  const fits = (id: string, cx: number, cy: number) => {
    const r = mapRef.current?.getBoundingClientRect();
    if (!r) return false;
    const s = byId(id);
    const k = r.width / MAP.w;
    const tx = r.left + (s.x + s.w / 2) * k;
    const ty = r.top + (s.y + s.h / 2) * k;
    const tol = Math.max(26, 0.6 * Math.max(s.w, s.h) * k);
    return Math.hypot(cx - tx, cy - ty) < tol;
  };

  const place = (id: string) => {
    setPlaced((p) => new Set(p).add(id));
    setPop(id);
    setSel(null);
    const left = LIST.length - placed.size - 1;
    setMsg(left === 0 ? '¡Mapa completo!' : `¡Pegado! Faltan ${left}.`);
  };
  const miss = (id: string) => {
    setShake(id);
    setMsg('Ese no es su lugar, prueba otra silueta blanca.');
    setTimeout(() => setShake(null), 500);
  };

  const onDown = (e: React.PointerEvent, id: string) => {
    if (e.button !== 0) return;
    const r = mapRef.current?.getBoundingClientRect();
    if (!r) return;
    const s = byId(id);
    const k = r.width / MAP.w;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDrag({ id, px: e.clientX, py: e.clientY, w: s.w * k * 1.15, h: s.h * k * 1.15, sx: e.clientX, sy: e.clientY, moved: false });
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag) return;
    const moved = drag.moved || Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6;
    setDrag({ ...drag, px: e.clientX, py: e.clientY, moved });
    setHot(moved && fits(drag.id, e.clientX, e.clientY));
  };
  const onUp = (e: React.PointerEvent) => {
    if (!drag) return;
    const { id, moved } = drag;
    setDrag(null);
    setHot(false);
    if (!moved) {
      setSel((cur) => (cur === id ? null : id));
      setMsg('Ahora toca su lugar en el mapa.');
      return;
    }
    if (fits(id, e.clientX, e.clientY)) place(id);
    else miss(id);
  };

  const onMapClick = (e: React.MouseEvent) => {
    if (!sel) return;
    if (fits(sel, e.clientX, e.clientY)) place(sel);
    else miss(sel);
  };

  useEffect(() => {
    if (!pop) return;
    const t = setTimeout(() => setPop(null), 600);
    return () => clearTimeout(t);
  }, [pop]);

  const target = drag?.moved ? drag.id : sel;

  return (
    <div className={`sm${done ? ' is-done' : ''}`}>
      <div className="sm-map" ref={mapRef} onClick={onMapClick} role="img" aria-label="Mapa reverso de São Paulo con siluetas para pegar stickers">
        <Img k={mapImg} alt="" sizes="(max-width: 760px) 92vw, 62vw" />
        {LIST.map((s) =>
          placed.has(s.id) ? (
            <img key={s.id} className={`sm-placed${pop === s.id ? ' is-pop' : ''}`} src={sticker(s.id)} alt="" draggable={false}
              style={{ left: pct(s.x, MAP.w), top: pct(s.y, MAP.h), width: pct(s.w, MAP.w), height: pct(s.h, MAP.h) }} />
          ) : target === s.id ? (
            <span key={s.id} className={`sm-target${hot ? ' is-hot' : ''}`} aria-hidden="true"
              style={{ left: pct(s.x, MAP.w), top: pct(s.y, MAP.h), width: pct(s.w, MAP.w), height: pct(s.h, MAP.h) }} />
          ) : null
        )}
      </div>

      <div className="sm-side">
        <div className="sm-sheet">
          <p className="sm-sheet-t">Stickers · Click Paulista</p>
          <div className="sm-grid">
            {LIST.map((s, i) => {
              const style = { width: `${(s.w / MAXD) * 88}%`, aspectRatio: `${s.w} / ${s.h}` };
              const out = placed.has(s.id) || drag?.id === s.id;
              return (
                <div key={s.id} className="sm-cell">
                  <img className="sm-hole" src={hole(s.id)} alt="" draggable={false} style={style} />
                  {!placed.has(s.id) && (
                    <button
                      className={`sm-st${out ? ' is-out' : ''}${sel === s.id ? ' is-sel' : ''}${shake === s.id ? ' is-shake' : ''}`}
                      style={style}
                      aria-label={`Sticker ${i + 1}${sel === s.id ? ', seleccionado' : ''}`}
                      aria-pressed={sel === s.id}
                      onPointerDown={(e) => onDown(e, s.id)}
                      onPointerMove={onMove}
                      onPointerUp={onUp}
                      onPointerCancel={() => { setDrag(null); setHot(false); }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(sel === s.id ? null : s.id); }
                      }}
                    >
                      <img src={sticker(s.id)} alt="" draggable={false} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className="sm-ctrl">
          <p className="sm-count" aria-live="polite">
            <strong>{placed.size}</strong>/{LIST.length} stickers · <span>{msg || 'Arrastra un sticker hasta su silueta.'}</span>
          </p>
          <div className="sm-btns">
            {sel && <button className="btn btn-small btn-solid" onClick={() => place(sel)}>Pegar en su lugar</button>}
            {placed.size > 0 && <button className="btn btn-small btn-ghost" onClick={() => { setPlaced(new Set()); setSel(null); setMsg(''); }}>Reiniciar</button>}
          </div>
        </div>
      </div>

      {drag?.moved &&
        createPortal(
          <img className={`sm-float${hot ? ' is-hot' : ''}`} src={sticker(drag.id)} alt="" draggable={false}
            style={{ width: drag.w, height: drag.h, left: drag.px - drag.w / 2, top: drag.py - drag.h / 2 }} />,
          document.body
        )}
    </div>
  );
}
