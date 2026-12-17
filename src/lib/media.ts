import media from '../data/media.json';

type Entry = { w: number; h: number; sizes: number[] };
const db = media as Record<string, Entry>;

export function info(key: string): Entry {
  const e = db[key];
  if (!e) throw new Error(`Imagen no encontrada: ${key}. Ejecuta scripts/images.py`);
  return e;
}
export const url = (key: string, w: number) => `media/${key}-${w}.webp`;
export function src(key: string, want = 1200) {
  const { sizes } = info(key);
  return url(key, sizes.find((s) => s >= want) ?? sizes[sizes.length - 1]);
}
export function srcSet(key: string) {
  return info(key).sizes.map((s) => `${url(key, s)} ${s}w`).join(', ');
}
