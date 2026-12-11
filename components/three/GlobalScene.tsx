"use client";

import { Component, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Grid, Float } from "@react-three/drei";
import { useRef, useMemo, useEffect, useState } from "react";
import * as THREE from "three";
import useMousePosition from "@/hooks/useMousePosition";
import { useTheme } from "@/hooks/useTheme";

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: unknown) {
    console.error("WebGL scene error:", error);
  }
  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

// Wireframe "debris" shapes drifting toward the camera with scroll
const DEBRIS = 14;

function scrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
}

// Scroll-linked global 3D environment — sits behind the whole page.
// The hero "core" flies off-screen as the user scrolls; a field of debris
// drifts toward the camera for real parallax.

function Core(props: { theme: "light" | "dark" }) {
  const mesh = useRef<THREE.Mesh>(null!);
  const inner = useRef<THREE.Mesh>(null!);
  const knot = useRef<THREE.Mesh>(null!);
  const satellite = useRef<THREE.Mesh>(null!);
  const group = useRef<THREE.Group>(null!);
  const mouse = useMousePosition();
  const { theme } = props;

  const colors = theme === "dark"
    ? { a: "#735cff", b: "#496bff", c: "#a18cff" }
    : { a: "#4f46e5", b: "#0891b2", c: "#9333ea" };

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: colors.a,
        emissive: colors.b,
        emissiveIntensity: theme === "dark" ? 0.5 : 0.25,
        metalness: 0.8,
        roughness: 0.25,
        flatShading: true,
        transparent: true,
        opacity: 0.95,
      }),
    [colors, theme]
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const st = scrollProgress();
    const px = (mouse.x / window.innerWidth) * 2 - 1;
    const py = -((mouse.y / window.innerHeight) * 2 - 1);

    // Core exits with scroll
    if (group.current) {
      group.current.position.set(
        px * 1.2,
        py * 0.8 - st * 2.5,
        -st * 16
      );
      group.current.rotation.x = t * 0.08 + py * 0.15;
      group.current.rotation.y = t * 0.12 + px * 0.15;
      group.current.rotation.z = st * 0.4;
    }
    if (mesh.current) {
      mesh.current.scale.setScalar(1 - st * 0.85);
      mesh.current.rotation.x += delta * 0.25;
      mesh.current.rotation.y += delta * 0.35;
    }
    if (inner.current) {
      inner.current.rotation.x -= delta * 0.15;
      inner.current.rotation.z += delta * 0.1;
    }
    if (knot.current) {
      knot.current.rotation.x += delta * 0.5;
      knot.current.rotation.y += delta * 0.7;
      knot.current.position.y = Math.sin(t * 0.8) * 0.25;
    }
    if (satellite.current) {
      const angle = t * 0.6;
      satellite.current.position.set(
        Math.cos(angle) * 2.2,
        Math.sin(angle * 0.8) * 0.6,
        Math.sin(angle) * 2.2
      );
      satellite.current.rotation.x += delta;
      satellite.current.rotation.y += delta * 2;
    }
  });

  return (
    <group ref={group} position={[0, 0, -8]}>
      <mesh ref={mesh} material={material}>
        <icosahedronGeometry args={[1.15, 24]} />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[1.42, 1]} />
        <meshBasicMaterial
          color={colors.c}
          wireframe
          transparent
          opacity={theme === "dark" ? 0.22 : 0.3}
        />
      </mesh>
      <mesh ref={knot} position={[0, 0.25, 0]}>
        <torusKnotGeometry args={[0.42, 0.13, 128, 24]} />
        <meshStandardMaterial
          color={colors.b}
          emissive={colors.b}
          emissiveIntensity={0.6}
          metalness={0.9}
          roughness={0.2}
          wireframe
        />
      </mesh>
      <mesh ref={satellite}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color={colors.c}
          emissive={colors.c}
          emissiveIntensity={0.8}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

function DebrisField(props: { theme: "light" | "dark" }) {
  const group = useRef<THREE.Group>(null!);
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const mouse = useMousePosition();
  const { theme } = props;
  const palette = theme === "dark"
    ? ["#735cff", "#496bff", "#a18cff", "#ffffff"]
    : ["#4f46e5", "#0891b2", "#9333ea", "#db2777"];

  const items = useMemo(
    () =>
      Array.from({ length: DEBRIS }, (_, i) => ({
        pos: [
          (Math.random() - 0.5) * 14,
          (Math.random() - 0.5) * 10,
          -6 - Math.random() * 26,
        ] as [number, number, number],
        scale: 0.15 + Math.random() * 0.55,
        speed: 0.15 + Math.random() * 0.5,
        rot: Math.random() * Math.PI,
        kind: i % 4,
      })),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const st = scrollProgress();
    const px = (mouse.x / window.innerWidth) * 2 - 1;
    const py = -((mouse.y / window.innerHeight) * 2 - 1);
    const groupZ = st * 34;

    if (group.current) {
      group.current.position.z = groupZ;
      group.current.position.x = px * 0.6;
      group.current.position.y = py * 0.4;
    }
    meshRefs.current.forEach((m, i) => {
      if (!m) return;
      const it = items[i];
      m.rotation.x += delta * it.speed * 0.4;
      m.rotation.y += delta * it.speed * 0.6;
      const drift = Math.sin(t * 0.5 + i) * 0.3;
      m.position.y = it.pos[1] + drift;
      // subtle individual parallax toward camera as you scroll
      m.position.z = it.pos[2] + (st * (10 + i * 1.5)) % 40 - 20;
    });
  });

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <mesh
          key={i}
          ref={(el) => {
            meshRefs.current[i] = el;
          }}
          position={it.pos}
          scale={it.scale}
        >
          {it.kind === 0 && <octahedronGeometry args={[1, 0]} />}
          {it.kind === 1 && <tetrahedronGeometry args={[1, 0]} />}
          {it.kind === 2 && <icosahedronGeometry args={[1, 0]} />}
          {it.kind === 3 && <boxGeometry args={[1, 1, 1]} />}
          <meshBasicMaterial
            color={palette[i % palette.length]}
            wireframe
            transparent
            opacity={theme === "dark" ? 0.35 : 0.45}
          />
        </mesh>
      ))}
    </group>
  );
}

function ParticleField(props: { theme: "light" | "dark" }) {
  const ref = useRef<THREE.Points>(null!);
  const mouse = useMousePosition();
  const { theme } = props;

  const count = 1800;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // spherical shell distribution
      const r = 8 + Math.random() * 18;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  const { accent, accent2 } = useMemo(
    () =>
      theme === "dark"
        ? { accent: new THREE.Color("#735cff"), accent2: new THREE.Color("#496bff") }
        : { accent: new THREE.Color("#4f46e5"), accent2: new THREE.Color("#0891b2") },
    [theme]
  );

  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const c = Math.random() > 0.5 ? accent : accent2;
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    return arr;
  }, [count, accent, accent2]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const st = scrollProgress();
    const px = (mouse.x / window.innerWidth) * 2 - 1;
    const py = -((mouse.y / window.innerHeight) * 2 - 1);
    if (ref.current) {
      ref.current.rotation.y = t * 0.03 + st * 1.2 + px * 0.12;
      ref.current.rotation.x = py * 0.08;
      ref.current.position.x = px * 0.8;
      ref.current.position.y = py * 0.5;
      ref.current.position.z = st * 10;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Chrome sphere cluster — foreground/midground composition element
function ChromeCluster(props: { theme: "light" | "dark" }) {
  const group = useRef<THREE.Group>(null!);
  const spheres = useRef<(THREE.Mesh | null)[]>([]);
  const mouse = useMousePosition();
  const { theme } = props;

  const items = useMemo(
    () => [
      { pos: [-5.5, 2.4, -4] as const, r: 0.9, speed: 0.4 },
      { pos: [5.2, -1.8, -6] as const, r: 0.55, speed: 0.6 },
      { pos: [4.4, 3.4, -9] as const, r: 0.35, speed: 0.8 },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const st = scrollProgress();
    const px = (mouse.x / window.innerWidth) * 2 - 1;
    const py = -((mouse.y / window.innerHeight) * 2 - 1);
    if (group.current) {
      group.current.position.set(px * 1.4 - st * 3, py * 0.9 + st * 1.2, -st * 10);
      group.current.rotation.y = t * 0.05;
    }
    spheres.current.forEach((m, i) => {
      if (!m) return;
      const it = items[i];
      m.position.y = it.pos[1] + Math.sin(t * it.speed) * 0.3;
      m.rotation.x += delta * it.speed * 0.5;
      m.rotation.z += delta * it.speed * 0.3;
    });
  });

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <mesh
          key={i}
          ref={(el) => { spheres.current[i] = el; }}
          position={it.pos as unknown as [number, number, number]}
        >
          <sphereGeometry args={[it.r, 48, 48]} />
          <meshStandardMaterial
            color={theme === "dark" ? "#c7c7d1" : "#e8e8ee"}
            metalness={0.95}
            roughness={0.12}
            envMapIntensity={1.4}
          />
        </mesh>
      ))}
      {/* orbital wire ring around the largest sphere */}
      <mesh position={items[0].pos as unknown as [number, number, number]} rotation={[Math.PI / 2.4, 0.4, 0]}>
        <torusGeometry args={[1.7, 0.008, 8, 128]} />
        <meshBasicMaterial
          color={theme === "dark" ? "#735cff" : "#4f46e5"}
          transparent
          opacity={theme === "dark" ? 0.5 : 0.4}
        />
      </mesh>
    </group>
  );
}

// Shader-driven distorted orb — vertex noise displacement, fresnel rim.
// The signature "digital universe" object of the scene.
const ORB_VERT = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vDisp;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z);
  }

  void main() {
    vec3 pos = position;
    float n = noise(pos * 1.6 + uTime * 0.22)
            + 0.5 * noise(pos * 3.4 - uTime * 0.14);
    pos += normal * n * 0.38;
    vDisp = n;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const ORB_FRAG = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vDisp;

  void main() {
    float fresnel = pow(1.0 - abs(dot(vNormal, vView)), 2.2);
    vec3 base = mix(uColorA, uColorB, vDisp * 0.8 + fresnel * 0.4);
    vec3 col = base + fresnel * vec3(0.35, 0.3, 0.6);
    gl_FragColor = vec4(col, 0.96);
  }
`;

function DistortedOrb(props: { theme: "light" | "dark" }) {
  const mesh = useRef<THREE.Mesh>(null!);
  const mouse = useMousePosition();
  const { theme } = props;

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: ORB_VERT,
        fragmentShader: ORB_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uColorA: {
            value: new THREE.Color(theme === "dark" ? "#1a1440" : "#dcd8f5"),
          },
          uColorB: {
            value: new THREE.Color(theme === "dark" ? "#735cff" : "#496bff"),
          },
        },
        transparent: true,
      }),
    [theme]
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const st = scrollProgress();
    const px = (mouse.x / window.innerWidth) * 2 - 1;
    const py = -((mouse.y / window.innerHeight) * 2 - 1);
    material.uniforms.uTime.value = t;
    if (mesh.current) {
      // hero-right placement, drifts up & away on scroll
      mesh.current.position.set(
        4.6 + px * 0.7,
        0.4 + py * 0.5 - st * 3.5,
        -5 - st * 14
      );
      mesh.current.rotation.y = t * 0.15 + px * 0.2;
      mesh.current.rotation.x = t * 0.08 + py * 0.15;
      const s = 1.35 * (1 - st * 0.7);
      mesh.current.scale.setScalar(Math.max(s, 0.05));
    }
  });

  return (
    <mesh ref={mesh} material={material}>
      <sphereGeometry args={[1.6, 96, 96]} />
    </mesh>
  );
}

// Spiral galaxy point cloud — the reference site's signature backdrop.
// Thousands of particles in a rotating disc, additive violet/cobalt.
function Galaxy({ theme }: { theme: "light" | "dark" }) {
  const ref = useRef<THREE.Points>(null!);
  const mouse = useMousePosition();
  const COUNT = 6000;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const cA = new THREE.Color(theme === "dark" ? "#765cff" : "#4f46e5");
    const cB = new THREE.Color(theme === "dark" ? "#496bff" : "#0891b2");
    const cC = new THREE.Color(theme === "dark" ? "#a99aff" : "#9333ea");
    const tmp = new THREE.Color();
    for (let i = 0; i < COUNT; i++) {
      const arm = i % 3;
      const t = Math.pow(Math.random(), 0.7); // denser toward center
      const radius = 2 + t * 16;
      const spin = radius * 0.9 + arm * ((Math.PI * 2) / 3);
      const spread = (1 - t) * 1.6 + 0.15;
      pos[i * 3] = Math.cos(spin) * radius + (Math.random() - 0.5) * spread * 2;
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread * 1.4 * (1 - t * 0.5);
      pos[i * 3 + 2] = Math.sin(spin) * radius + (Math.random() - 0.5) * spread * 2;
      tmp.copy(cA).lerp(Math.random() > 0.6 ? cB : cC, Math.random() * 0.7);
      col[i * 3] = tmp.r;
      col[i * 3 + 1] = tmp.g;
      col[i * 3 + 2] = tmp.b;
    }
    return { positions: pos, colors: col };
  }, [COUNT, theme]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const st = scrollProgress();
    const px = (mouse.x / window.innerWidth) * 2 - 1;
    const py = -((mouse.y / window.innerHeight) * 2 - 1);
    if (ref.current) {
      ref.current.rotation.z = t * 0.02 + st * 0.8;
      ref.current.rotation.y = t * 0.015 + px * 0.25;
      ref.current.position.set(px * 2 - st * 4, py * 1.2 + st * 2, -14 - st * 10);
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.09}
        vertexColors
        transparent
        opacity={theme === "dark" ? 0.9 : 0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Morphing particle sculpture — points on a sphere displaced by layered
// sine waves, like the reference's breathing form. Sits hero-right.
function ParticleSculpture({ theme }: { theme: "light" | "dark" }) {
  const ref = useRef<THREE.Points>(null!);
  const mouse = useMousePosition();
  const COUNT = 3500;
  const base = useRef<Float32Array | null>(null);

  const { positions } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      pos[i * 3] = Math.cos(theta) * r * 2.1;
      pos[i * 3 + 1] = y * 2.1;
      pos[i * 3 + 2] = Math.sin(theta) * r * 2.1;
    }
    base.current = pos.slice();
    return { positions: pos };
  }, [COUNT]);

  const colorAttr = useMemo(() => {
    const col = new Float32Array(COUNT * 3);
    const cA = new THREE.Color(theme === "dark" ? "#a99aff" : "#4f46e5");
    const cB = new THREE.Color(theme === "dark" ? "#496bff" : "#0891b2");
    const tmp = new THREE.Color();
    for (let i = 0; i < COUNT; i++) {
      tmp.copy(cA).lerp(cB, Math.random());
      col[i * 3] = tmp.r;
      col[i * 3 + 1] = tmp.g;
      col[i * 3 + 2] = tmp.b;
    }
    return col;
  }, [COUNT, theme]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const st = scrollProgress();
    const px = (mouse.x / window.innerWidth) * 2 - 1;
    const py = -((mouse.y / window.innerHeight) * 2 - 1);
    const geo = ref.current?.geometry;
    const attr = geo?.attributes.position as THREE.BufferAttribute | undefined;
    if (attr && base.current) {
      const arr = attr.array as Float32Array;
      const src = base.current;
      for (let i = 0; i < COUNT; i++) {
        const ix = i * 3;
        const bx = src[ix], by = src[ix + 1], bz = src[ix + 2];
        const w = Math.sin(bx * 1.4 + t * 0.9) * Math.cos(by * 1.2 - t * 0.7) * Math.sin(bz * 1.6 + t * 0.5);
        const d = 1 + w * 0.22;
        arr[ix] = bx * d;
        arr[ix + 1] = by * d;
        arr[ix + 2] = bz * d;
      }
      attr.needsUpdate = true;
    }
    if (ref.current) {
      ref.current.position.set(3.6 + px * 0.8 - st * 2, -0.4 + py * 0.5 + st * 1.5, -6 - st * 12);
      ref.current.rotation.y = t * 0.12 + px * 0.15;
      ref.current.rotation.x = t * 0.05 + py * 0.1;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colorAttr, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={theme === "dark" ? 0.85 : 0.65}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Rig() {
  const { camera } = useThree();
  useFrame((state) => {
    const st = scrollProgress();
    // slow cinematic dolly as you scroll deeper into the page
    camera.position.z = 8 + st * 14;
    camera.position.y = -st * 1.5;
    camera.lookAt(0, -st * 1.5, -10 - st * 10);
  });
  return null;
}

export default function GlobalScene() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <ErrorBoundary>
        <Canvas
          dpr={[1, 1.8]}
          camera={{ position: [0, 0, 8], fov: 55 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ background: "transparent" }}
        >
          <ambientLight intensity={theme === "dark" ? 0.4 : 0.7} />
          <directionalLight
            position={[4, 6, 4]}
            intensity={theme === "dark" ? 1.4 : 1.1}
            color={theme === "dark" ? "#a5b4fc" : "#ffffff"}
          />
          <pointLight
            position={[-6, -4, 2]}
            intensity={theme === "dark" ? 30 : 15}
            color={theme === "dark" ? "#22d3ee" : "#0891b2"}
            distance={20}
          />
          <Rig />
          <ChromeCluster theme={theme} />
          <DistortedOrb theme={theme} />
          <Galaxy theme={theme} />
          <ParticleSculpture theme={theme} />
          <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.5}>
            <Core theme={theme} />
          </Float>
          <DebrisField theme={theme} />
          <ParticleField theme={theme} />
          <Grid
            position={[0, -5.5, -12]}
            args={[60, 60]}
            cellSize={0.9}
            cellThickness={0.6}
            cellColor={theme === "dark" ? "#1e293b" : "#cbd5e1"}
            sectionSize={4.5}
            sectionThickness={1}
            sectionColor={theme === "dark" ? "#334155" : "#94a3b8"}
            fadeDistance={34}
            fadeStrength={2.5}
            infiniteGrid
          />
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}
