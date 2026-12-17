// Distribución espacial del universo. Añadir un proyecto en data/projects.ts
// crea su isla automáticamente; aquí solo se definen Inicio, About y los puentes.
import { projects } from '../data/projects';
import type { ArtKind } from '../components/IslandArt';

export type WorldIsland = {
  id: string;
  hash: string;
  kind: ArtKind;
  label: string;
  kicker: string;
  pos: [number, number, number];
  size: number;
  top: string;
  rock: string;
  labelY: number;
};

const base: WorldIsland[] = [
  { id: 'home', hash: '#inicio', kind: 'home', label: 'Inicio', kicker: 'Isla principal', pos: [0, 0, 0], size: 3.2, top: '#e9e1d7', rock: '#b3a493', labelY: 2.6 },
  { id: 'about', hash: '#about', kind: 'about', label: 'About', kicker: 'Isla', pos: [-9.5, 1.2, -5], size: 2.1, top: '#cfc5a8', rock: '#a99682', labelY: 2.3 },
];

export const WORLD: WorldIsland[] = [
  ...base,
  ...projects.map((p) => ({
    id: p.slug,
    hash: `#${p.slug}`,
    kind: p.island.kind,
    label: p.title,
    kicker: p.islandName,
    pos: p.island.pos,
    size: p.island.size,
    top: p.island.top,
    rock: p.island.rock,
    labelY: 2.2,
  })),
];

// Puentes: Inicio ↔ About, Inicio → primer proyecto y un recorrido entre proyectos.
const ids = projects.map((p) => p.slug);
export const BRIDGES: [string, string][] = [
  ['home', 'about'],
  ['home', ids[0]],
  ...ids.slice(1).map((id, i) => [ids[i], id] as [string, string]),
  [ids[ids.length - 1], 'home'],
];
