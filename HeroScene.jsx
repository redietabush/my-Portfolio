import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/* ------------------------------------------------------------------ */
/* Geometry: developer-themed "< / >" plus a few quiet abstract forms  */
/* ------------------------------------------------------------------ */

const extrudeSettings = {
  depth: 0.34,
  bevelEnabled: true,
  bevelThickness: 0.07,
  bevelSize: 0.055,
  bevelSegments: 5,
  curveSegments: 4,
};

function chevronGeometry() {
  // A thick "<" chevron
  const s = new THREE.Shape();
  s.moveTo(0.5, 1);
  s.lineTo(-0.5, 0);
  s.lineTo(0.5, -1);
  s.lineTo(0.92, -1);
  s.lineTo(-0.08, 0);
  s.lineTo(0.92, 1);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, extrudeSettings);
  g.center();
  return g;
}

function slashGeometry() {
  const s = new THREE.Shape();
  s.moveTo(-0.48, -1.1);
  s.lineTo(-0.08, -1.1);
  s.lineTo(0.48, 1.1);
  s.lineTo(0.08, 1.1);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, extrudeSettings);
  g.center();
  return g;
}

function roundedCubeGeometry(size = 0.62, radius = 0.14) {
  const h = size / 2 - radius;
  const s = new THREE.Shape();
  s.moveTo(-h, -size / 2);
  s.lineTo(h, -size / 2);
  s.quadraticCurveTo(size / 2, -size / 2, size / 2, -h);
  s.lineTo(size / 2, h);
  s.quadraticCurveTo(size / 2, size / 2, h, size / 2);
  s.lineTo(-h, size / 2);
  s.quadraticCurveTo(-size / 2, size / 2, -size / 2, h);
  s.lineTo(-size / 2, -h);
  s.quadraticCurveTo(-size / 2, -size / 2, -h, -size / 2);
  const g = new THREE.ExtrudeGeometry(s, {
    depth: size - 0.24,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.12,
    bevelSegments: 6,
    curveSegments: 8,
  });
  g.center();
  return g;
}

/* ------------------------------------------------------------------ */

function useMaterials() {
  return useMemo(
    () => ({
      graphite: new THREE.MeshPhysicalMaterial({
        color: '#373B47',
        metalness: 0.6,
        roughness: 0.26,
        clearcoat: 1,
        clearcoatRoughness: 0.18,
      }),
      violet: new THREE.MeshPhysicalMaterial({
        color: '#8B5CF6',
        metalness: 0,
        roughness: 0.32,
        clearcoat: 0.8,
        clearcoatRoughness: 0.15,
        envMapIntensity: 0.45,
        emissive: '#5b21b6',
        emissiveIntensity: 0.18,
      }),
      ink: new THREE.MeshPhysicalMaterial({
        color: '#ECECE9',
        metalness: 0.05,
        roughness: 0.38,
        clearcoat: 0.6,
      }),
      wire: new THREE.MeshBasicMaterial({ color: '#8B5CF6', wireframe: true, transparent: true, opacity: 0.35 }),
    }),
    [],
  );
}

/** Soft studio reflections without loading any HDR files. */
function StudioEnvironment() {
  const gl = useThree((state) => state.gl);
  const env = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const texture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    return texture;
  }, [gl]);
  useEffect(() => () => env.dispose(), [env]);
  // Attaches to the scene as scene.environment
  return <primitive object={env} attach="environment" />;
}

/** One floating object: idle bob + slow spin, scales up on hover, spins once on click. */
function FloatingMesh({ geometry, material, position, rotation = [0, 0, 0], scale = 1, speed = 1, phase = 0, spin = 0.15 }) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);
  const extraSpin = useRef(0);
  const [px, py, pz] = position;
  const [rx, ry, rz] = rotation;

  // Initial transform is applied once, so hover re-renders never reset the spin
  useLayoutEffect(() => {
    const m = ref.current;
    m.position.set(px, py, pz);
    m.rotation.set(rx, ry, rz);
    m.scale.setScalar(scale);
  }, [px, py, pz, rx, ry, rz, scale]);

  useFrame((state, delta) => {
    const m = ref.current;
    if (!m) return;
    const t = state.clock.elapsedTime * speed + phase;
    m.position.y = py + Math.sin(t) * 0.12;
    m.position.x = px + Math.cos(t * 0.7) * 0.04;
    m.rotation.x = rx + Math.sin(t * 0.6) * 0.12;
    m.rotation.y += delta * spin;
    if (extraSpin.current > 0) {
      const step = Math.min(extraSpin.current, delta * 7);
      m.rotation.y += step;
      extraSpin.current -= step;
    }
    const target = scale * (hovered ? 1.1 : 1);
    m.scale.setScalar(THREE.MathUtils.damp(m.scale.x, target, 8, delta));
  });

  return (
    <mesh
      ref={ref}
      geometry={geometry}
      material={material}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = '';
      }}
      onClick={(e) => {
        e.stopPropagation();
        extraSpin.current += Math.PI * 2;
      }}
    />
  );
}

/** Whole cluster leans toward the pointer and eases in on load. */
function Cluster({ compact }) {
  const group = useRef();
  const pointer = useRef({ x: 0, y: 0 });
  const mats = useMaterials();

  const geo = useMemo(
    () => ({
      chevron: chevronGeometry(),
      slash: slashGeometry(),
      cube: roundedCubeGeometry(),
      sphere: new THREE.SphereGeometry(0.32, 48, 48),
      dot: new THREE.SphereGeometry(0.13, 32, 32),
      torus: new THREE.TorusGeometry(0.4, 0.11, 32, 96),
      ico: new THREE.IcosahedronGeometry(0.62, 0),
    }),
    [],
  );

  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => g.dispose());
      Object.values(mats).forEach((m) => m.dispose());
    },
    [geo, mats],
  );

  // Track the pointer across the whole window so the scene reacts even over text
  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    // Gentle idle sway (also what touch devices see)
    const idleY = Math.sin(t * 0.25) * 0.12;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.18 + idleY + pointer.current.x * 0.32, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.06 + pointer.current.y * 0.16, 3, delta);
    const s = compact ? 1.02 : 1.08;
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, s, 2.2, delta));
  });

  return (
    <group ref={group} scale={0.6}>
      {/* < / > */}
      <FloatingMesh geometry={geo.chevron} material={mats.graphite} position={[-1.3, 0.08, 0]} rotation={[0, 0.25, 0]} speed={0.8} spin={0} />
      <FloatingMesh geometry={geo.slash} material={mats.violet} position={[0, 0, 0.35]} rotation={[0, -0.15, 0.04]} speed={0.9} phase={1.2} spin={0} />
      <FloatingMesh geometry={geo.chevron} material={mats.graphite} position={[1.3, -0.08, 0]} rotation={[0, Math.PI - 0.25, 0]} speed={0.85} phase={2.4} spin={0} />

      {/* Supporting forms */}
      <FloatingMesh geometry={geo.sphere} material={mats.ink} position={compact ? [1.55, -1.45, 0.5] : [2.15, -1.45, 0.4]} speed={0.7} phase={0.6} spin={0.1} />
      <FloatingMesh geometry={geo.torus} material={mats.graphite} position={compact ? [-1.5, 1.45, -0.4] : [1.95, 1.5, -0.6]} rotation={[0.9, 0.3, 0]} speed={0.6} phase={3.1} spin={0.25} />
      {!compact && (
        <>
          <FloatingMesh geometry={geo.cube} material={mats.graphite} position={[-2.05, 1.5, -0.9]} rotation={[0.5, 0.6, 0.2]} speed={0.55} phase={4.2} spin={0.18} />
          <FloatingMesh geometry={geo.ico} material={mats.wire} position={[-2.0, -1.55, -0.8]} speed={0.5} phase={5} spin={0.22} />
          <FloatingMesh geometry={geo.dot} material={mats.violet} position={[0.85, 1.75, 0.6]} speed={1.1} phase={0.3} spin={0} />
        </>
      )}
    </group>
  );
}

/** Watches the first ~2 seconds of frames; reports if the device can't keep up. */
function PerformanceGuard({ onLowPerformance }) {
  const frames = useRef(0);
  const elapsed = useRef(0);
  const done = useRef(false);
  useFrame((_, delta) => {
    if (done.current) return;
    // Ignore the first frames (shader compilation)
    frames.current += 1;
    if (frames.current < 20) return;
    elapsed.current += delta;
    if (frames.current >= 140) {
      done.current = true;
      const fps = (frames.current - 20) / elapsed.current;
      if (fps < 28) onLowPerformance?.();
    }
  });
  return null;
}

export default function HeroScene({ compact = false, active = true, onReady, onLowPerformance }) {
  const dpr = useMemo(() => Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 1.75), [compact]);

  return (
    <Canvas
      dpr={dpr}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 8.4], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.NeutralToneMapping;
        gl.toneMappingExposure = 1;
        onReady?.();
      }}
      aria-hidden="true"
    >
      <StudioEnvironment />
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 5, 6]} intensity={1.2} />
      <pointLight position={[-4, -2, 3]} intensity={18} color="#8B5CF6" distance={12} />
      <Cluster compact={compact} />
      <PerformanceGuard onLowPerformance={onLowPerformance} />
    </Canvas>
  );
}
