// Geometría procedural de las islas (sin modelos externos: carga instantánea).
import { useMemo } from 'react';
import * as THREE from 'three';
import type { ArtKind } from '../components/IslandArt';

function rng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function rockGeometry(size: number, seed: number) {
  const h = size * 1.5;
  const g = new THREE.CylinderGeometry(size, size * 0.12, h, 10, 4);
  g.translate(0, -h / 2, 0);
  const r = rng(seed);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const cache = new Map<string, [number, number, number]>();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const key = `${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`;
    if (!cache.has(key)) {
      const top = y > -0.01;
      const k = top ? 0.04 : 0.22;
      cache.set(key, [x + (r() - 0.5) * size * k, top ? 0 : y + (r() - 0.5) * size * 0.18, z + (r() - 0.5) * size * k]);
    }
    const [nx, ny, nz] = cache.get(key)!;
    pos.setXYZ(i, nx, ny, nz);
  }
  g.computeVertexNormals();
  return g;
}

const M = (color: string, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) => (
  <meshStandardMaterial color={color} flatShading roughness={0.85} {...extra} />
);
const Glow = (color: string, i = 2.2) => <meshStandardMaterial color={color} emissive={color} emissiveIntensity={i} toneMapped={false} />;

export function Rock({ size, seed, top, rock }: { size: number; seed: number; top: string; rock: string }) {
  const geo = useMemo(() => rockGeometry(size, seed), [size, seed]);
  return (
    <group>
      <mesh geometry={geo}>{M(rock)}</mesh>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[size * 1.02, size * 0.98, 0.2, 10]} />
        {M(top)}
      </mesh>
    </group>
  );
}

function Cypress({ p, h = 1.1, c = '#5f6e52' }: { p: [number, number, number]; h?: number; c?: string }) {
  return (
    <mesh position={[p[0], p[1] + h / 2, p[2]]}>
      <coneGeometry args={[h * 0.22, h, 6]} />
      {M(c)}
    </mesh>
  );
}

function Tree({ p, c = '#7a8c63' }: { p: [number, number, number]; c?: string }) {
  return (
    <group position={p}>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 0.6, 5]} />
        {M('#6b5240')}
      </mesh>
      <mesh position={[0, 0.85, 0]}>
        <icosahedronGeometry args={[0.42, 0]} />
        {M(c)}
      </mesh>
    </group>
  );
}

export function Decor({ kind, size }: { kind: ArtKind; size: number }) {
  const s = size;
  switch (kind) {
    case 'home':
      return (
        <group position={[0, 0.18, 0]}>
          {/* Maqueta arquitectónica: pabellón con arcada */}
          <mesh position={[0, 0.5, -0.3]}>
            <boxGeometry args={[2.6, 1, 1.3]} />
            {M('#fbf8f3')}
          </mesh>
          <mesh position={[0, 1.05, -0.3]}>
            <boxGeometry args={[2.8, 0.1, 1.5]} />
            {M('#efe8de')}
          </mesh>
          {[-0.9, -0.3, 0.3, 0.9].map((x) => (
            <group key={x} position={[x, 0, 0.36]}>
              <mesh position={[0, 0.32, 0]}>
                <boxGeometry args={[0.36, 0.64, 0.02]} />
                {M('#bfb1a1')}
              </mesh>
              <mesh position={[0, 0.64, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.18, 0.18, 0.02, 12, 1, false, 0, Math.PI]} />
                {M('#bfb1a1')}
              </mesh>
            </group>
          ))}
          {/* Portal de entrada hacia el archipiélago */}
          <group position={[s * 0.75, 0, s * 0.35]} rotation={[0, -0.9, 0]}>
            <mesh position={[-0.35, 0.55, 0]}>
              <boxGeometry args={[0.12, 1.1, 0.12]} />
              {M('#f6f1ea')}
            </mesh>
            <mesh position={[0.35, 0.55, 0]}>
              <boxGeometry args={[0.12, 1.1, 0.12]} />
              {M('#f6f1ea')}
            </mesh>
            <mesh position={[0, 1.1, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.35, 0.06, 6, 12, Math.PI]} />
              {M('#c2643c')}
            </mesh>
          </group>
          <Cypress p={[-1.75, 0, 0.6]} h={1.4} />
          <Cypress p={[-1.45, 0, 1.1]} h={1} c="#6d7c5e" />
          <Cypress p={[1.6, 0, -0.9]} h={1.2} />
          <Tree p={[-0.6, 0, 1.4]} />
        </group>
      );
    case 'about':
      return (
        <group position={[0, 0.18, 0]}>
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[1.4, 0.8, 1]} />
            {M('#f7f2ea')}
          </mesh>
          <mesh position={[0, 1.05, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[1.1, 0.6, 4]} />
            {M('#c2643c')}
          </mesh>
          <mesh position={[0, 0.3, 0.51]}>
            <boxGeometry args={[0.3, 0.6, 0.02]} />
            {M('#8f7f6e')}
          </mesh>
          <Tree p={[1.2, 0, 0.5]} />
          <Tree p={[-1.1, 0, -0.5]} c="#8a9a6b" />
          <Cypress p={[-1.2, 0, 0.7]} h={0.9} />
        </group>
      );
    case 'neon':
      return (
        <group position={[0, 0.2, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[s * 0.7, 0.05, 6, 48]} />
            {Glow('#ff4fa3')}
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[s * 0.55, 0.035, 6, 48]} />
            {Glow('#e8f24a', 1.6)}
          </mesh>
          <group position={[0, 0, s * 0.62]}>
            <mesh position={[-0.45, 0.5, 0]}>
              <boxGeometry args={[0.08, 1, 0.08]} />
              {Glow('#5cf28f')}
            </mesh>
            <mesh position={[0.45, 0.5, 0]}>
              <boxGeometry args={[0.08, 1, 0.08]} />
              {Glow('#5cf28f')}
            </mesh>
            <mesh position={[0, 1, 0]}>
              <boxGeometry args={[1, 0.12, 0.08]} />
              {Glow('#5cf28f')}
            </mesh>
          </group>
          {[0, 1, 2, 3].map((i) => {
            const a = (i / 4) * Math.PI * 2 + 0.6;
            return (
              <group key={i} position={[Math.cos(a) * s * 0.88, 0, Math.sin(a) * s * 0.88]}>
                <mesh position={[0, 0.4, 0]}>
                  <cylinderGeometry args={[0.025, 0.025, 0.8, 4]} />
                  {M('#6c6475')}
                </mesh>
                <mesh position={[0, 0.85, 0]}>
                  <sphereGeometry args={[0.09, 8, 8]} />
                  {Glow(i % 2 ? '#e8f24a' : '#ff4fa3', 3)}
                </mesh>
              </group>
            );
          })}
          <pointLight position={[0, 1.2, 0]} color="#ff4fa3" intensity={6} distance={5} />
        </group>
      );
    case 'tea':
      return (
        <group position={[0, 0.18, 0]}>
          {[
            [s * 0.85, 0.22, '#56714f'],
            [s * 0.62, 0.22, '#6f8d64'],
            [s * 0.38, 0.22, '#86a678'],
          ].map(([r, h, c], i) => (
            <mesh key={i} position={[0, 0.11 + i * 0.22, 0]}>
              <cylinderGeometry args={[r as number, (r as number) + 0.06, h as number, 10]} />
              {M(c as string)}
            </mesh>
          ))}
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const r = i % 2 ? s * 0.74 : s * 0.5;
            return (
              <mesh key={i} position={[Math.cos(a) * r, (i % 2 ? 0.3 : 0.52), Math.sin(a) * r]}>
                <icosahedronGeometry args={[0.12, 0]} />
                {M('#3f5a3c')}
              </mesh>
            );
          })}
          <mesh position={[0, 1.15, 0]} rotation={[0, 0.4, 0]}>
            <octahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial color="#bb9a5d" metalness={0.6} roughness={0.35} flatShading />
          </mesh>
        </group>
      );
    case 'honey':
      return (
        <group position={[0, 0.18, 0]}>
          <mesh position={[-0.3, 0.45, 0]}>
            <cylinderGeometry args={[0.45, 0.45, 0.9, 20]} />
            <meshStandardMaterial color="#3a2117" roughness={0.4} metalness={0.4} />
          </mesh>
          <mesh position={[-0.3, 0.95, 0]}>
            <cylinderGeometry args={[0.47, 0.47, 0.14, 20]} />
            <meshStandardMaterial color="#c98250" roughness={0.3} metalness={0.7} />
          </mesh>
          <group position={[0.75, 0.35, 0.4]}>
            {[0, 1, 2, 3, 4].map((i) => {
              const a = (i / 5) * Math.PI * 2;
              return (
                <mesh key={i} position={[Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22]} rotation={[0, -a, 0.5]} scale={[1, 0.35, 0.6]}>
                  <sphereGeometry args={[0.22, 8, 6]} />
                  {M('#e48a3c')}
                </mesh>
              );
            })}
            <mesh>
              <sphereGeometry args={[0.1, 8, 6]} />
              {M('#f4d29a')}
            </mesh>
          </group>
          <Tree p={[0.6, 0, -0.9]} c="#b6793f" />
        </group>
      );
    case 'desert':
      return (
        <group position={[0, 0.12, 0]}>
          <mesh position={[-0.5, 0, 0.2]} scale={[1.3, 0.35, 0.9]}>
            <sphereGeometry args={[0.8, 10, 6]} />
            {M('#c99d62')}
          </mesh>
          <mesh position={[0.7, 0, -0.3]} scale={[1, 0.28, 0.8]}>
            <sphereGeometry args={[0.8, 10, 6]} />
            {M('#e2bf87')}
          </mesh>
          <mesh position={[0.2, 0.42, 0.55]}>
            <boxGeometry args={[0.32, 0.42, 0.2]} />
            <meshStandardMaterial color="#d98c2b" emissive="#d98c2b" emissiveIntensity={0.6} roughness={0.2} />
          </mesh>
          <mesh position={[0.2, 0.7, 0.55]}>
            <boxGeometry args={[0.14, 0.14, 0.14]} />
            {M('#2a2018')}
          </mesh>
          <Jaguar />
          <pointLight position={[0.2, 1, 1]} color="#ffcf73" intensity={4} distance={4} />
        </group>
      );
    case 'city':
      return (
        <group position={[0, 0.18, 0]}>
          <mesh position={[0, 0.02, 0]}>
            <boxGeometry args={[s * 1.1, 0.04, s * 0.8]} />
            {M('#f6c3d3')}
          </mesh>
          {Array.from({ length: 9 }).map((_, i) => {
            const cols = ['#d6246e', '#f2b134', '#2f9bd6', '#7cc35a', '#e8572e', '#8a4fd1'];
            return (
              <mesh key={i} position={[0, 0.1 + i * 0.16, 0]} rotation={[0, i % 2 ? Math.PI / 2 : 0, 0]}>
                <boxGeometry args={[0.6, 0.14, 0.2]} />
                {M(cols[i % cols.length])}
              </mesh>
            );
          })}
          {[
            [1.1, 0.5, 0.3, '#ffffff'],
            [-1.1, 0.35, -0.4, '#f2b134'],
            [0.9, 0.3, -0.8, '#2f9bd6'],
            [-0.8, 0.6, 0.7, '#ffffff'],
          ].map(([x, h, z, c], i) => (
            <mesh key={i} position={[x as number, (h as number) / 2, z as number]}>
              <boxGeometry args={[0.35, h as number, 0.35]} />
              {M(c as string)}
            </mesh>
          ))}
        </group>
      );
  }
}

function Jaguar() {
  const geo = useMemo(() => {
    const sh = new THREE.Shape();
    sh.moveTo(0, 0);
    sh.bezierCurveTo(0.1, 0.25, 0.5, 0.32, 0.8, 0.26);
    sh.lineTo(0.95, 0.42);
    sh.lineTo(1.0, 0.3);
    sh.bezierCurveTo(1.12, 0.28, 1.16, 0.18, 1.1, 0.1);
    sh.lineTo(1.0, 0.1);
    sh.lineTo(0.95, 0);
    sh.lineTo(0.85, 0);
    sh.lineTo(0.8, 0.12);
    sh.lineTo(0.3, 0.12);
    sh.lineTo(0.22, 0);
    sh.lineTo(0.12, 0);
    sh.bezierCurveTo(0.05, 0.1, -0.2, 0.2, -0.45, 0.32);
    sh.lineTo(-0.42, 0.26);
    sh.bezierCurveTo(-0.2, 0.15, -0.05, 0.08, 0, 0);
    return new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false });
  }, []);
  return (
    <mesh geometry={geo} position={[-0.9, 0.25, -0.2]} rotation={[0, 0.3, 0]} scale={0.9}>
      {M('#2a2018')}
    </mesh>
  );
}
