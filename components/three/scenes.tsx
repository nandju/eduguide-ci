"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

// Avertissement interne de @react-three/fiber avec three ≥ 0.180 (sans impact) : on le filtre.
if (typeof window !== "undefined" && !(window as unknown as { __eduWarnPatched?: boolean }).__eduWarnPatched) {
  (window as unknown as { __eduWarnPatched?: boolean }).__eduWarnPatched = true;
  const warn = console.warn.bind(console);
  console.warn = (...args: unknown[]) => {
    if (typeof args[0] === "string" && args[0].includes("THREE.Clock")) return;
    warn(...args);
  };
}

export type SceneVariant = "cap" | "network" | "shapes" | "orbit" | "float";

const NAVY = "#10264b";
const NAVY_LIGHT = "#2a4a80";
const GREEN = "#078a50";
const GREEN_LIGHT = "#12b56b";
const MIST = "#e8eefb";

/* ------------------------------------------------------------------ */
/* Pointeur global (le canvas est souvent sous le contenu)              */
/* ------------------------------------------------------------------ */
const pointer = { x: 0, y: 0 };
function usePointerTracking(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled]);
}

/** Parallaxe très légère (§12) */
function Parallax({ children, strength = 0.12, animate }: { children: React.ReactNode; strength?: number; animate: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!g.current || !animate) return;
    const k = 1 - Math.pow(0.001, dt);
    g.current.rotation.y += (pointer.x * strength - g.current.rotation.y) * k;
    g.current.rotation.x += (pointer.y * strength * 0.6 - g.current.rotation.x) * k;
  });
  return <group ref={g}>{children}</group>;
}

/* ------------------------------------------------------------------ */
/* Toque de diplômé — inspirée du logo Eduguide                        */
/* ------------------------------------------------------------------ */
function GraduationCap({ animate, scale = 1 }: { animate: boolean; scale?: number }) {
  const g = useRef<THREE.Group>(null);
  const tassel = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!animate) return;
    const t = state.clock.elapsedTime;
    if (g.current) g.current.rotation.y = -0.6 + Math.sin(t * 0.35) * 0.35;
    if (tassel.current) tassel.current.rotation.z = Math.sin(t * 1.6) * 0.08;
  });
  return (
    <group ref={g} scale={scale} rotation={[0.38, -0.6, 0]}>
      {/* plateau bleu nuit */}
      <RoundedBox args={[2.7, 0.16, 2.7]} radius={0.1} smoothness={4} position={[0, 0.42, 0]} rotation={[0, Math.PI / 4, 0]}>
        <meshPhysicalMaterial color={NAVY} roughness={0.42} metalness={0.15} clearcoat={0.6} clearcoatRoughness={0.3} />
      </RoundedBox>
      {/* liseré clair */}
      <RoundedBox args={[2.55, 0.07, 2.55]} radius={0.04} smoothness={3} position={[0, 0.3, 0]} rotation={[0, Math.PI / 4, 0]}>
        <meshStandardMaterial color={MIST} roughness={0.5} />
      </RoundedBox>
      {/* corps vert */}
      <RoundedBox args={[1.55, 0.85, 1.55]} radius={0.12} smoothness={4} position={[0, -0.2, 0]} rotation={[0, Math.PI / 4, 0]}>
        <meshPhysicalMaterial color={GREEN} roughness={0.35} metalness={0.05} clearcoat={0.4} />
      </RoundedBox>
      {/* bouton central */}
      <mesh position={[0, 0.53, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.06, 24]} />
        <meshStandardMaterial color={GREEN_LIGHT} roughness={0.4} />
      </mesh>
      {/* gland */}
      <group ref={tassel} position={[-1.9, 0.5, 0]}>
        <mesh position={[0.95, 0.04, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 1.9, 8]} />
          <meshStandardMaterial color={GREEN_LIGHT} />
        </mesh>
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.9, 8]} />
          <meshStandardMaterial color={GREEN_LIGHT} />
        </mesh>
        <mesh position={[0, -0.92, 0]}>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshPhysicalMaterial color={GREEN} roughness={0.3} clearcoat={0.5} />
        </mesh>
        <mesh position={[0, -1.32, 0]}>
          <coneGeometry args={[0.24, 0.62, 24, 1, true]} />
          <meshStandardMaterial color={GREEN} roughness={0.5} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Formes géométriques secondaires                                     */
/* ------------------------------------------------------------------ */
type ShapeDef = { kind: "ico" | "torus" | "octa" | "sphere" | "box"; pos: [number, number, number]; s: number; color: string; speed: number };

/** Les positions sont normalisées (-1 → 1) puis adaptées à la taille réelle du canvas : rien n'est coupé. */
function FloatingShapes({ shapes, animate }: { shapes: ShapeDef[]; animate: boolean }) {
  const { viewport } = useThree();
  const hw = viewport.width / 2;
  const hh = viewport.height / 2;
  const k = Math.min(1, viewport.width / 6);
  return (
    <>
      {shapes.map((sh, i) => (
        <Float key={i} speed={animate ? sh.speed : 0} rotationIntensity={animate ? 0.8 : 0} floatIntensity={animate ? 0.5 : 0}>
          <mesh
            position={[sh.pos[0] * (hw - sh.s * k * 1.4), sh.pos[1] * (hh - sh.s * k * 1.6), sh.pos[2]]}
            scale={sh.s * k}
            rotation={[i, i * 0.7, 0]}
          >
            {sh.kind === "ico" && <icosahedronGeometry args={[1, 0]} />}
            {sh.kind === "torus" && <torusGeometry args={[0.8, 0.26, 24, 64]} />}
            {sh.kind === "octa" && <octahedronGeometry args={[1, 0]} />}
            {sh.kind === "sphere" && <sphereGeometry args={[1, 32, 32]} />}
            {sh.kind === "box" && <boxGeometry args={[1.2, 1.2, 1.2]} />}
            <meshPhysicalMaterial
              color={sh.color}
              roughness={sh.kind === "ico" || sh.kind === "octa" ? 0.25 : 0.35}
              metalness={0.1}
              clearcoat={0.7}
              flatShading={sh.kind === "ico" || sh.kind === "octa"}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} />
      <directionalLight position={[-5, 2, -3]} intensity={0.4} color="#9ec5ff" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 4, 4]} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={1} color="#bfe9d3" position={[-5, 0, 2]} scale={[3, 6, 1]} />
        <Lightformer form="circle" intensity={1.2} color="#c7d6ff" position={[5, 1, -2]} scale={3} />
      </Environment>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Réseau de partenaires (sphère de nœuds connectés)                   */
/* ------------------------------------------------------------------ */
function Network({ animate }: { animate: boolean }) {
  const g = useRef<THREE.Group>(null);
  const { positions, lines } = useMemo(() => {
    const N = 72;
    const pts: THREE.Vector3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      pts.push(new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r).multiplyScalar(2.2));
    }
    const seg: number[] = [];
    for (let i = 0; i < N; i++)
      for (let j = i + 1; j < N; j++) if (pts[i].distanceTo(pts[j]) < 0.95) seg.push(...pts[i].toArray(), ...pts[j].toArray());
    return { positions: pts, lines: new Float32Array(seg) };
  }, []);

  useFrame((_, dt) => {
    if (g.current && animate) g.current.rotation.y += dt * 0.08;
  });

  return (
    <group ref={g} rotation={[0.3, 0, 0.12]}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#7fa6e6" transparent opacity={0.28} />
      </lineSegments>
      {positions.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[i % 7 === 0 ? 0.09 : 0.045, 16, 16]} />
          <meshStandardMaterial
            color={i % 7 === 0 ? GREEN_LIGHT : "#ffffff"}
            emissive={i % 7 === 0 ? GREEN : "#1b3766"}
            emissiveIntensity={i % 7 === 0 ? 0.6 : 0.3}
          />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[1.25, 48, 48]} />
        <meshPhysicalMaterial color={NAVY_LIGHT} roughness={0.25} clearcoat={1} transparent opacity={0.55} />
      </mesh>
      <GraduationCap animate={animate} scale={0.42} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Orbite des domaines (filières)                                      */
/* ------------------------------------------------------------------ */
function Orbit({ animate }: { animate: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current && animate) g.current.rotation.y += dt * 0.25;
  });
  const items = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return { pos: [Math.cos(a) * 2.3, Math.sin(a * 2) * 0.25, Math.sin(a) * 2.3] as [number, number, number], i };
      }),
    [],
  );
  return (
    <group rotation={[0.35, 0, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.3, 0.012, 8, 128]} />
        <meshBasicMaterial color={NAVY} transparent opacity={0.25} />
      </mesh>
      <group ref={g}>
        {items.map(({ pos, i }) => (
          <RoundedBox key={i} args={[0.42, 0.42, 0.42]} radius={0.08} position={pos} rotation={[i, i, 0]}>
            <meshPhysicalMaterial color={i % 2 ? GREEN : NAVY} roughness={0.3} clearcoat={0.8} />
          </RoundedBox>
        ))}
      </group>
      <Float speed={animate ? 1.4 : 0} floatIntensity={animate ? 0.6 : 0} rotationIntensity={0}>
        <GraduationCap animate={animate} scale={0.62} />
      </Float>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Composition des scènes                                              */
/* ------------------------------------------------------------------ */
const heroShapes: ShapeDef[] = [
  { kind: "ico", pos: [-0.85, 0.75, -0.5], s: 0.42, color: GREEN, speed: 1.2 },
  { kind: "torus", pos: [0.85, 0.85, -1], s: 0.5, color: NAVY, speed: 1 },
  { kind: "octa", pos: [0.9, -0.7, 0], s: 0.36, color: GREEN_LIGHT, speed: 1.5 },
  { kind: "sphere", pos: [-0.8, -0.8, 0], s: 0.24, color: "#ffffff", speed: 1.8 },
  { kind: "box", pos: [-0.95, 0.05, -1.5], s: 0.26, color: NAVY_LIGHT, speed: 1.1 },
];

const capShapes: ShapeDef[] = [
  { kind: "ico", pos: [-0.8, 0.8, -1], s: 0.32, color: GREEN, speed: 1.2 },
  { kind: "torus", pos: [0.82, 0.75, -1.5], s: 0.38, color: NAVY, speed: 1 },
  { kind: "octa", pos: [0.85, -0.55, -0.5], s: 0.28, color: GREEN_LIGHT, speed: 1.5 },
  { kind: "sphere", pos: [-0.85, -0.45, -0.5], s: 0.18, color: NAVY_LIGHT, speed: 1.8 },
];

const headerShapes: ShapeDef[] = [
  { kind: "ico", pos: [-0.55, 0.5, 0], s: 0.7, color: GREEN, speed: 1.1 },
  { kind: "torus", pos: [0.55, 0.25, -0.6], s: 0.85, color: NAVY, speed: 0.9 },
  { kind: "octa", pos: [0.05, -0.6, 0.4], s: 0.55, color: GREEN_LIGHT, speed: 1.4 },
  { kind: "sphere", pos: [0.75, -0.7, -1], s: 0.3, color: "#ffffff", speed: 1.7 },
  { kind: "box", pos: [-0.75, -0.55, -1.2], s: 0.38, color: NAVY_LIGHT, speed: 1.2 },
];

export default function SceneCanvas({ variant, active, reduced }: { variant: SceneVariant; active: boolean; reduced: boolean }) {
  const animate = active && !reduced;
  usePointerTracking(animate);

  const camera: { position: [number, number, number]; fov: number } =
    variant === "network" ? { position: [0, 0, 6.2], fov: 42 } : variant === "shapes" ? { position: [0, 0, 5.2], fov: 45 } : variant === "orbit" ? { position: [0, 0.6, 7.4], fov: 40 } : { position: [0, 0.3, 7], fov: 38 };

  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={camera}
      frameloop={animate ? "always" : "demand"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <Lights />
      {variant === "cap" && (
        <Parallax animate={animate}>
          <Float speed={animate ? 1.3 : 0} floatIntensity={animate ? 0.8 : 0} rotationIntensity={animate ? 0.2 : 0}>
            <GraduationCap animate={animate} scale={0.9} />
          </Float>
          <FloatingShapes shapes={capShapes} animate={animate} />
          <ContactShadows position={[0, -1.6, 0]} opacity={0.25} scale={5} blur={2.8} far={3} color={NAVY} frames={animate ? Infinity : 1} />
        </Parallax>
      )}
      {variant === "float" && (
        <Parallax animate={animate} strength={0.18}>
          <FloatingShapes shapes={heroShapes} animate={animate} />
        </Parallax>
      )}
      {variant === "shapes" && (
        <Parallax animate={animate} strength={0.2}>
          <FloatingShapes shapes={headerShapes} animate={animate} />
        </Parallax>
      )}
      {variant === "network" && (
        <Parallax animate={animate} strength={0.15}>
          <Network animate={animate} />
        </Parallax>
      )}
      {variant === "orbit" && (
        <Parallax animate={animate} strength={0.1}>
          <Orbit animate={animate} />
          <ContactShadows position={[0, -1.5, 0]} opacity={0.2} scale={5.5} blur={2.4} far={4} color={NAVY} frames={animate ? Infinity : 1} />
        </Parallax>
      )}
    </Canvas>
  );
}
