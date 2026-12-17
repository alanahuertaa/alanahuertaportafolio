// Isla ilustrada en 2.5D (SVG). Se usa en móvil, cabeceras de página y como
// alternativa cuando el dispositivo no puede mostrar la escena 3D.
import type { IslandKind } from '../data/projects';

export type ArtKind = IslandKind | 'home' | 'about';

const PAL: Record<ArtKind, { top: string; rim: string; rock: string; dark: string }> = {
  home: { top: '#e9e1d7', rim: '#f6f1ea', rock: '#b3a493', dark: '#8f7f6e' },
  about: { top: '#cfc5a8', rim: '#e4dcc4', rock: '#a99682', dark: '#85725f' },
  neon: { top: '#2a2533', rim: '#4a4155', rock: '#4a4352', dark: '#2b2630' },
  tea: { top: '#617a62', rim: '#7d977c', rock: '#8c7b64', dark: '#6b5c48' },
  honey: { top: '#d08a4c', rim: '#e2a66c', rock: '#9b5a35', dark: '#7a4227' },
  desert: { top: '#d8b27a', rim: '#ead0a0', rock: '#8a6d4b', dark: '#6c5338' },
  city: { top: '#f0d9dc', rim: '#fbeef0', rock: '#a5848a', dark: '#82656b' },
};

function Decor({ kind }: { kind: ArtKind }) {
  switch (kind) {
    case 'home':
      return (
        <g>
          <rect x="70" y="52" width="100" height="44" fill="#fbf8f3" />
          <rect x="70" y="48" width="100" height="6" fill="#efe8de" />
          {[80, 104, 128, 152].map((x) => (
            <path key={x} d={`M${x} 96 V74 a8 8 0 0 1 16 0 V96 Z`} fill="#c9bcad" />
          ))}
          <ellipse cx="52" cy="78" rx="7" ry="20" fill="#5f6e52" />
          <ellipse cx="190" cy="80" rx="6" ry="17" fill="#6d7c5e" />
        </g>
      );
    case 'about':
      return (
        <g>
          <rect x="88" y="62" width="60" height="34" fill="#f7f2ea" />
          <path d="M82 64 L118 40 L154 64 Z" fill="#c2643c" />
          <rect x="110" y="74" width="16" height="22" fill="#8f7f6e" />
          <rect x="93" y="70" width="11" height="10" fill="#d9e2e6" />
          <rect x="132" y="70" width="11" height="10" fill="#d9e2e6" />
          <rect x="178" y="70" width="4" height="24" fill="#6b5240" />
          <circle cx="180" cy="62" r="15" fill="#7a8c63" />
        </g>
      );
    case 'neon':
      return (
        <g>
          <ellipse cx="120" cy="96" rx="70" ry="17" fill="none" stroke="#ff4fa3" strokeWidth="3" />
          <ellipse cx="120" cy="96" rx="58" ry="12" fill="none" stroke="#e8f24a" strokeWidth="2" opacity=".8" />
          <path d="M100 96 V58 H140 V96" fill="none" stroke="#5cf28f" strokeWidth="4" />
          {[52, 188].map((x) => (
            <g key={x}>
              <rect x={x - 1.5} y="62" width="3" height="32" fill="#6c6475" />
              <circle cx={x} cy="60" r="6" fill="#e8f24a" />
              <circle cx={x} cy="60" r="12" fill="#e8f24a" opacity=".2" />
            </g>
          ))}
        </g>
      );
    case 'tea':
      return (
        <g>
          <ellipse cx="120" cy="88" rx="78" ry="20" fill="#56714f" />
          <ellipse cx="120" cy="76" rx="56" ry="15" fill="#6f8d64" />
          <ellipse cx="120" cy="66" rx="34" ry="10" fill="#86a678" />
          {[70, 96, 144, 170].map((x, i) => (
            <circle key={x} cx={x} cy={i % 2 ? 80 : 86} r="4" fill="#3f5a3c" />
          ))}
          <path d="M112 50 l8 -12 l8 12 l-8 6 Z" fill="#bb9a5d" />
        </g>
      );
    case 'honey':
      return (
        <g>
          <rect x="92" y="54" width="40" height="38" fill="#3a2117" />
          <ellipse cx="112" cy="92" rx="20" ry="6" fill="#3a2117" />
          <ellipse cx="112" cy="54" rx="20" ry="6" fill="#b06a3a" />
          <rect x="92" y="48" width="40" height="6" fill="#b06a3a" />
          <ellipse cx="112" cy="48" rx="20" ry="6" fill="#c98250" />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="162" cy="74" rx="5" ry="11" fill="#e48a3c" transform={`rotate(${a} 162 82)`} />
          ))}
          <circle cx="162" cy="82" r="4" fill="#f4d29a" />
        </g>
      );
    case 'desert':
      return (
        <g>
          <ellipse cx="88" cy="90" rx="48" ry="14" fill="#c99d62" />
          <ellipse cx="150" cy="92" rx="44" ry="11" fill="#e2bf87" />
          <path d="M140 78 c6 -8 18 -10 26 -6 l6 -6 l2 7 c6 2 8 8 6 12 h-6 l-4 -4 l-18 2 l-4 6 h-6 Z" fill="#2a2018" />
          <rect x="100" y="64" width="16" height="22" rx="2" fill="#d98c2b" />
          <rect x="104" y="58" width="8" height="7" fill="#2a2018" />
          <circle cx="108" cy="75" r="18" fill="#ffcf73" opacity=".18" />
          <line x1="60" y1="20" x2="60" y2="62" stroke="#f1e8dc" strokeWidth="1" />
          <circle cx="60" cy="68" r="7" fill="#f6efe6" />
        </g>
      );
    case 'city':
      return (
        <g>
          <path d="M62 92 l40 -12 l36 8 l40 -10 l-6 18 l-40 10 l-36 -8 l-40 10 Z" fill="#f6c3d3" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={i % 2 ? 108 : 104} y={86 - i * 8} width={i % 2 ? 22 : 30} height="7" fill={['#d6246e', '#f2b134', '#2f9bd6', '#7cc35a', '#e8572e', '#8a4fd1', '#d6246e'][i]} />
          ))}
          <rect x="150" y="70" width="14" height="22" fill="#ffffff" />
          <rect x="168" y="78" width="12" height="14" fill="#2f9bd6" />
          <rect x="66" y="74" width="16" height="18" fill="#f2b134" />
        </g>
      );
  }
}

export function IslandArt({ kind, className, title }: { kind: ArtKind; className?: string; title?: string }) {
  const p = PAL[kind];
  return (
    <svg className={className} viewBox="0 0 240 210" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <ellipse cx="120" cy="204" rx="60" ry="5" fill="#000" opacity=".08" />
      <path d="M18 96 C24 140 74 168 120 196 C166 168 216 140 222 96 Z" fill={p.rock} />
      <path d="M18 96 C24 140 74 168 120 196 L104 110 Z" fill={p.dark} opacity=".45" />
      <path d="M150 112 L120 196 C150 176 190 150 210 116 Z" fill="#fff" opacity=".08" />
      <path d="M70 140 l6 18 M164 146 l-4 16 M120 190 v12" stroke={p.dark} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="120" cy="96" rx="102" ry="30" fill={p.top} />
      <ellipse cx="120" cy="94" rx="102" ry="28" fill="none" stroke={p.rim} strokeWidth="2" />
      <Decor kind={kind} />
    </svg>
  );
}
