// Escena 3D del universo (escritorio y tablet). Se carga bajo demanda.
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { OrbitControls as OC } from 'three-stdlib';
import { Decor, Rock } from './islands';
import { WORLD, BRIDGES, type WorldIsland } from './layout';

export type Focus = 'home' | 'projects';

type Props = { focus: Focus; reduced: boolean; highlight?: string | null; onSelect: (hash: string) => void; onHover?: (id: string | null) => void };

const VIEWS: Record<Focus, { pos: [number, number, number]; target: [number, number, number]; dist: number }> = {
  home: { pos: [6, 20, 41], target: [7.5, -1.6, 0], dist: 1 },
  projects: { pos: [21, 19, 33], target: [22.5, 0, -0.5], dist: 1 },
};

function CameraRig({ focus, flyTo, reduced }: { focus: Focus; flyTo: WorldIsland | null; reduced: boolean }) {
  const { camera, size } = useThree();
  const controls = useThree((s) => s.controls) as unknown as OC | null;
  const goal = useRef<{ pos: THREE.Vector3; target: THREE.Vector3 } | null>(null);

  useEffect(() => {
    const aspect = size.width / size.height;
    const k = Math.max(1, 1.55 / aspect);
    let pos: THREE.Vector3, target: THREE.Vector3;
    if (flyTo) {
      target = new THREE.Vector3(...flyTo.pos);
      pos = target.clone().add(new THREE.Vector3(0, 4, 7.5));
    } else {
      const v = VIEWS[focus];
      target = new THREE.Vector3(...v.target);
      const off = new THREE.Vector3(...v.pos).sub(target).multiplyScalar(k);
      if (aspect < 1) {
        // Tablet en vertical: mundo centrado en la mitad superior, panel abajo.
        target.x = focus === 'home' ? 8 : 18;
        target.y -= 5.5;
        off.multiplyScalar(focus === 'home' ? 1.02 : 0.72);
      }
      pos = target.clone().add(off);
    }
    goal.current = { pos, target };
    if (reduced && controls) {
      camera.position.copy(pos);
      controls.target.copy(target);
      controls.update();
      goal.current = null;
    }
  }, [focus, flyTo, size.width, size.height, reduced, controls, camera]);

  useEffect(() => {
    if (!controls) return;
    const stop = () => (goal.current = null);
    controls.addEventListener('start', stop);
    return () => controls.removeEventListener('start', stop);
  }, [controls]);

  useFrame((_, dt) => {
    const g = goal.current;
    if (!g || !controls) return;
    const a = 1 - Math.pow(0.02, dt);
    camera.position.lerp(g.pos, a);
    controls.target.lerp(g.target, a);
    controls.update();
    if (camera.position.distanceTo(g.pos) < 0.05) goal.current = null;
  });
  return null;
}

function Island({ isl, i, hovered, setHovered, onPick, reduced }: { isl: WorldIsland; i: number; hovered: boolean; setHovered: (id: string | null) => void; onPick: (isl: WorldIsland) => void; reduced: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const label = useRef<HTMLButtonElement>(null);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock, camera }) => {
    const g = ref.current;
    if (!g) return;
    // Lejos: etiqueta compacta (solo nombre) para que no se encimen.
    const d = camera.position.distanceTo(g.getWorldPosition(tmp));
    label.current?.classList.toggle('is-far', d > 46);
    label.current?.classList.toggle('is-very-far', d > 70);
    const t = clock.elapsedTime;
    g.position.y = isl.pos[1] + (reduced ? 0 : Math.sin(t * 0.6 + i * 1.7) * 0.12);
    const s = THREE.MathUtils.lerp(g.scale.x, hovered ? 1.06 : 1, 0.12);
    g.scale.setScalar(s);
  });
  return (
    <group
      ref={ref}
      position={isl.pos}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(isl.id);
      }}
      onPointerOut={() => setHovered(null)}
      onClick={(e) => {
        e.stopPropagation();
        onPick(isl);
      }}
    >
      <Rock size={isl.size} seed={i * 97 + 13} top={isl.top} rock={isl.rock} />
      <Decor kind={isl.kind} size={isl.size} />
      <Html position={[0, isl.labelY, 0]} center zIndexRange={[20, 0]} wrapperClass="isl-label-wrap">
        <button
          ref={label}
          className={`isl-label${hovered ? ' is-hot' : ''}${isl.kind === 'home' ? ' is-home' : ''}`}
          onClick={() => onPick(isl)}
          onFocus={() => setHovered(isl.id)}
          onBlur={() => setHovered(null)}
          onMouseEnter={() => setHovered(isl.id)}
          onMouseLeave={() => setHovered(null)}
        >
          <span className="isl-kicker">{isl.kicker}</span>
          <span className="isl-name">{isl.label}</span>
        </button>
      </Html>
    </group>
  );
}

function Bridge({ a, b }: { a: WorldIsland; b: WorldIsland }) {
  const { planks, rope } = useMemo(() => {
    const A = new THREE.Vector3(...a.pos), B = new THREE.Vector3(...b.pos);
    const dir = B.clone().sub(A).setY(0).normalize();
    const start = A.clone().add(dir.clone().multiplyScalar(a.size * 0.92)).setY(a.pos[1] + 0.12);
    const end = B.clone().sub(dir.clone().multiplyScalar(b.size * 0.92)).setY(b.pos[1] + 0.12);
    const mid = start.clone().lerp(end, 0.5).add(new THREE.Vector3(0, -0.7, 0));
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const n = Math.max(6, Math.round(start.distanceTo(end) / 0.32));
    const planks = Array.from({ length: n }, (_, i) => {
      const t = (i + 0.5) / n;
      const p = curve.getPoint(t);
      const tan = curve.getTangent(t);
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), tan);
      return { p, q };
    });
    const side = new THREE.Vector3(-dir.z, 0, dir.x).multiplyScalar(0.32);
    const rope = [-1, 1].map((sgn) => {
      const pts = curve.getPoints(24).map((p) => p.clone().add(side.clone().multiplyScalar(sgn)).add(new THREE.Vector3(0, 0.32, 0)));
      return new THREE.BufferGeometry().setFromPoints(pts);
    });
    return { planks, rope };
  }, [a, b]);
  return (
    <group>
      {planks.map(({ p, q }, i) => (
        <mesh key={i} position={p} quaternion={q}>
          <boxGeometry args={[0.24, 0.05, 0.62]} />
          <meshStandardMaterial color={i % 3 ? '#b59a7c' : '#a68b6d'} flatShading roughness={0.9} />
        </mesh>
      ))}
      {rope.map((g, i) => (
        <primitive key={i} object={new THREE.Line(g, new THREE.LineBasicMaterial({ color: '#7d6a58' }))} />
      ))}
    </group>
  );
}

function Clouds({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const clouds = useMemo(() => {
    const r = (() => {
      let s = 7;
      return () => ((s = (s * 16807) % 2147483647) / 2147483647);
    })();
    return Array.from({ length: 18 }, (_, i) => ({
      x: -24 + r() * 68,
      y: i % 5 === 0 ? 1 + r() * 2 : -6.5 + r() * 2.5,
      z: i % 5 === 0 ? -24 - r() * 6 : -16 + r() * 30,
      s: 0.6 + r() * 0.9,
      puffs: Array.from({ length: 4 }, (_, j) => [j * 0.9 - 1.3, r() * 0.4, (r() - 0.5) * 0.8, 0.7 + r() * 0.6] as const),
      v: 0.08 + r() * 0.15,
    }));
  }, []);
  useFrame((_, dt) => {
    if (reduced || !ref.current) return;
    ref.current.children.forEach((c, i) => {
      c.position.x += clouds[i].v * dt;
      if (c.position.x > 46) c.position.x = -28;
    });
  });
  return (
    <group ref={ref}>
      {clouds.map((c, i) => (
        <group key={i} position={[c.x, c.y, c.z]} scale={c.s}>
          {c.puffs.map(([x, y, z, s], j) => (
            <mesh key={j} position={[x, y, z]} scale={[s, s * 0.62, s]}>
              <icosahedronGeometry args={[0.9, 1]} />
              <meshStandardMaterial color="#ffffff" emissive="#f4ece4" emissiveIntensity={0.6} flatShading roughness={1} transparent opacity={0.9} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function Dust({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const n = 260, arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = -18 + Math.random() * 58;
      arr[i * 3 + 1] = -3 + Math.random() * 10;
      arr[i * 3 + 2] = -12 + Math.random() * 22;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);
  useFrame(({ clock }) => {
    if (!reduced && ref.current) ref.current.position.y = Math.sin(clock.elapsedTime * 0.2) * 0.4;
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color="#fff3d6" size={0.07} transparent opacity={0.75} depthWrite={false} />
    </points>
  );
}

function Birds({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0.25, -0.3, 0.05, -0.15, 0, 0, -0.1, 0, 0, 0.25, 0.3, 0.05, -0.15, 0, 0, -0.1]), 3));
    g.computeVertexNormals();
    return g;
  }, []);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = reduced ? 0 : clock.elapsedTime;
    ref.current.children.forEach((b, i) => {
      const a = t * 0.18 + i * 1.6;
      const r = 5 + i * 1.3;
      b.position.set(9 + Math.cos(a) * r * 2, 4.2 + i * 0.5 + Math.sin(t * 1.3 + i) * 0.2, Math.sin(a) * r);
      b.rotation.y = -a;
      b.scale.y = 1 + Math.sin(t * 6 + i) * 0.6;
    });
  });
  return (
    <group ref={ref}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} geometry={geo}>
          <meshStandardMaterial color="#fffaf2" side={THREE.DoubleSide} flatShading />
        </mesh>
      ))}
    </group>
  );
}

export default function World3D({ focus, reduced, highlight, onSelect, onHover }: Props) {
  const [hovered, setHoveredState] = useState<string | null>(null);
  const [flyTo, setFlyTo] = useState<WorldIsland | null>(null);
  const setHovered = (id: string | null) => {
    setHoveredState(id);
    onHover?.(id);
    document.body.style.cursor = id ? 'pointer' : '';
  };
  useEffect(() => () => void (document.body.style.cursor = ''), []);
  useEffect(() => setFlyTo(null), [focus]);

  const pick = (isl: WorldIsland) => {
    if (isl.hash === '#inicio' && focus === 'home') return;
    if (reduced) return onSelect(isl.hash);
    setFlyTo(isl);
    window.setTimeout(() => onSelect(isl.hash), 650);
  };

  const byId = useMemo(() => Object.fromEntries(WORLD.map((w) => [w.id, w])), []);

  return (
    <Canvas
      className="world-canvas"
      dpr={[1, 1.75]}
      camera={{ fov: 35, near: 0.5, far: 140, position: [5, 13, 25] }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onPointerMissed={() => setHovered(null)}
    >
      <fog attach="fog" args={['#eadfd3', 80, 180]} />
      <hemisphereLight args={['#fff4e6', '#a89a8c', 1.25]} />
      <directionalLight position={[10, 16, 9]} intensity={1.7} color="#ffe9cf" />
      <directionalLight position={[-12, 6, -10]} intensity={0.35} color="#cdd6ea" />
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.08}
        minDistance={8}
        maxDistance={120}
        minPolarAngle={0.45}
        maxPolarAngle={1.25}
        screenSpacePanning={false}
        panSpeed={0.9}
        rotateSpeed={0.5}
        zoomSpeed={0.7}
      />
      <CameraRig focus={focus} flyTo={flyTo} reduced={reduced} />
      {WORLD.map((isl, i) => (
        <Island key={isl.id} isl={isl} i={i} hovered={hovered === isl.id || highlight === isl.id} setHovered={setHovered} onPick={pick} reduced={reduced} />
      ))}
      {BRIDGES.map(([a, b]) => (
        <Bridge key={a + b} a={byId[a]} b={byId[b]} />
      ))}
      <Clouds reduced={reduced} />
      <Dust reduced={reduced} />
      <Birds reduced={reduced} />
    </Canvas>
  );
}
