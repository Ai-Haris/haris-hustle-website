"use client";

import { useRef, useMemo, useState, useCallback } from "react";
import { Canvas, useFrame, type ThreeElements } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";

// ─── Node definitions — distributed on sphere r=6 ───────────────────────────

const NODES = [
  { id: 0, label: "Claude",      color: "#f97316", pos: new THREE.Vector3( 0.0,  0.0,  6.0) },
  { id: 1, label: "n8n",         color: "#ef4444", pos: new THREE.Vector3(-3.5,  2.0,  4.5) },
  { id: 2, label: "Supabase",    color: "#3ecf8e", pos: new THREE.Vector3( 3.5,  2.0,  4.0) },
  { id: 3, label: "OpenAI",      color: "#a1a1aa", pos: new THREE.Vector3(-2.0, -3.0,  5.0) },
  { id: 4, label: "Gmail",       color: "#ea4335", pos: new THREE.Vector3( 4.0, -2.0,  3.5) },
  { id: 5, label: "Telegram",    color: "#229ED9", pos: new THREE.Vector3(-5.5,  0.0,  2.0) },
  { id: 6, label: "ElevenLabs",  color: "#8b5cf6", pos: new THREE.Vector3( 0.0,  5.0,  3.0) },
  { id: 7, label: "Slack",       color: "#4A9C6F", pos: new THREE.Vector3( 5.0,  1.0,  2.0) },
  { id: 8, label: "Webhook",     color: "#06b6d4", pos: new THREE.Vector3(-3.0, -3.5, -2.5) },
  { id: 9, label: "Notion",      color: "#c4c4c4", pos: new THREE.Vector3( 1.0, -4.0, -4.0) },
] as const;

// Logical workflow edges
const EDGES: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 6],
  [1, 4], [1, 5], [1, 7], [1, 8],
  [2, 8], [3, 1], [6, 1], [8, 9], [5, 8],
];

// ─── Bezier curve helper ─────────────────────────────────────────────────────

function makeCurve(
  a: THREE.Vector3,
  b: THREE.Vector3,
  seed: number
): THREE.QuadraticBezierCurve3 {
  // Deterministic control-point offset using seed
  const s1 = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  const s2 = Math.sin(seed * 269.5 + 183.3) * 43758.5453;
  const dx = (s1 - Math.floor(s1) - 0.5) * 3.5;
  const dy = (s2 - Math.floor(s2) - 0.5) * 2.5;
  const mid = new THREE.Vector3()
    .addVectors(a, b)
    .multiplyScalar(0.5)
    .add(new THREE.Vector3(dx, dy, 0));
  return new THREE.QuadraticBezierCurve3(a.clone(), mid, b.clone());
}

// ─── Glow shader material (sine-wave opacity) ────────────────────────────────

const GLOW_VERT = /* glsl */ `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const GLOW_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOffset;
  uniform vec3  uColor;
  varying vec3 vNormal;
  void main() {
    float pulse = 0.6 + 0.4 * sin(uTime * 2.0 + uOffset);
    float rim   = 1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0);
    float alpha = pulse * rim * 0.55;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

// ─── Single node ─────────────────────────────────────────────────────────────

function ConstellationNode({
  node,
  onHover,
  hovered,
}: {
  node: (typeof NODES)[number];
  onHover: (id: number | null) => void;
  hovered: number | null;
}) {
  const coreRef   = useRef<THREE.Mesh>(null!);
  const glowRef   = useRef<THREE.Mesh>(null!);
  const uniforms  = useMemo(
    () => ({
      uTime:   { value: 0 },
      uOffset: { value: Math.random() * Math.PI * 2 },
      uColor:  { value: new THREE.Color("#22d3ee") },
    }),
    []
  );

  const isHovered = hovered === node.id;
  const targetScale = useRef(1);

  useFrame(({ clock }) => {
    uniforms.uTime.value = clock.elapsedTime;

    // Lerp node scale
    targetScale.current = THREE.MathUtils.lerp(
      targetScale.current,
      isHovered ? 1.5 : 1.0,
      0.12
    );
    coreRef.current.scale.setScalar(targetScale.current);
    glowRef.current.scale.setScalar(targetScale.current);
  });

  return (
    <group position={node.pos}>
      {/* Core sphere */}
      <mesh
        ref={coreRef}
        onPointerOver={(e) => { e.stopPropagation(); onHover(node.id); }}
        onPointerOut={() => onHover(null)}
      >
        <sphereGeometry args={[0.25, 20, 20]} />
        <meshStandardMaterial
          color={node.color}
          emissive={node.color}
          emissiveIntensity={isHovered ? 1.8 : 0.9}
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>

      {/* Glow shell — custom shader with rim + pulse */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.6, 20, 20]} />
        <shaderMaterial
          vertexShader={GLOW_VERT}
          fragmentShader={GLOW_FRAG}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Soft point light emanating from node */}
      <pointLight
        color={node.color}
        intensity={isHovered ? 1.6 : 0.6}
        distance={4}
        decay={2}
      />

      {/* Tooltip */}
      {isHovered && (
        <Html
          center
          position={[0, 0.6, 0]}
          style={{ pointerEvents: "none" }}
          zIndexRange={[100, 0]}
        >
          <div
            style={{
              background: "rgba(9,9,11,0.92)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8,
              padding: "4px 10px",
              fontSize: 11,
              fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
              color: "#f4f4f5",
              whiteSpace: "nowrap",
              backdropFilter: "blur(12px)",
              boxShadow:
                "0 4px 16px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            {node.label}
          </div>
        </Html>
      )}
    </group>
  );
}

// ─── Single edge: bezier line + flowing particle ──────────────────────────────

function ConstellationEdge({
  from,
  to,
  index,
  colorA,
  colorB,
}: {
  from: THREE.Vector3;
  to: THREE.Vector3;
  index: number;
  colorA: string;
  colorB: string;
}) {
  const particleRef = useRef<THREE.Mesh>(null!);
  const progress    = useRef(Math.random());
  const speed       = 0.003 + (Math.sin(index * 53.7) * 0.5 + 0.5) * 0.003;

  const { curve, linePoints } = useMemo(() => {
    const c = makeCurve(from, to, index);
    return { curve: c, linePoints: c.getPoints(50) };
  }, [from, to, index]);

  const blendColor = useMemo(() => {
    const ca = new THREE.Color(colorA);
    const cb = new THREE.Color(colorB);
    return ca.lerp(cb, 0.5).getStyle();
  }, [colorA, colorB]);

  useFrame(() => {
    progress.current = (progress.current + speed) % 1;
    const pt = curve.getPoint(progress.current);
    particleRef.current.position.copy(pt);
  });

  return (
    <group>
      <Line
        points={linePoints}
        color="#06b6d4"
        lineWidth={0.6}
        transparent
        opacity={0.2}
      />
      {/* Flowing particle */}
      <mesh ref={particleRef}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshBasicMaterial color={blendColor} transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

// ─── Full scene (auto-rotating group) ────────────────────────────────────────

function ConstellationScene() {
  const groupRef  = useRef<THREE.Group>(null!);
  const [hovered, setHovered] = useState<number | null>(null);
  const onHover = useCallback((id: number | null) => setHovered(id), []);

  useFrame(() => {
    groupRef.current.rotation.y += 0.001;
    groupRef.current.rotation.x =
      Math.sin(groupRef.current.rotation.y * 0.3) * 0.06;
  });

  return (
    <group ref={groupRef}>
      {/* Ambient + fill */}
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.2} color="#22d3ee" />

      {/* Edges (render first, behind nodes) */}
      {EDGES.map(([a, b], i) => (
        <ConstellationEdge
          key={i}
          from={NODES[a].pos}
          to={NODES[b].pos}
          index={i}
          colorA={NODES[a].color}
          colorB={NODES[b].color}
        />
      ))}

      {/* Nodes */}
      {NODES.map((node) => (
        <ConstellationNode
          key={node.id}
          node={node}
          onHover={onHover}
          hovered={hovered}
        />
      ))}
    </group>
  );
}

// ─── Canvas export ────────────────────────────────────────────────────────────

export default function WorkflowConstellation() {
  return (
    <div className="absolute inset-0 w-full h-full" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 55, near: 0.1, far: 200 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
        }}
        dpr={[1, 1.5]}
        style={{ background: "transparent" }}
        performance={{ min: 0.5 }}
      >
        <ConstellationScene />
      </Canvas>
    </div>
  );
}
