"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/lib/motion";

type Vec3 = [number, number, number];

type NodeSpec = {
  label: string;
  detail: string;
  position: Vec3;
  radius: number;
  tone: "gold" | "signal";
  labelOffset: Vec3;
};

const NODES: NodeSpec[] = [
  {
    label: "API",
    detail: "rest · validated",
    position: [0, 0.95, 0],
    radius: 0.13,
    tone: "gold",
    labelOffset: [0, 0.5, 0],
  },
  {
    label: "Service",
    detail: "spring boot",
    position: [1.95, 0.3, -0.35],
    radius: 0.095,
    tone: "signal",
    labelOffset: [0.2, 0.46, 0],
  },
  {
    label: "Database",
    detail: "mysql 8",
    position: [3.05, -1.0, 0.25],
    radius: 0.1,
    tone: "gold",
    labelOffset: [0.05, -0.46, 0],
  },
  {
    label: "Flyway",
    detail: "schema versions",
    position: [-1.75, -0.1, 0.6],
    radius: 0.075,
    tone: "signal",
    labelOffset: [-0.2, 0.42, 0],
  },
  {
    label: "Analytics",
    detail: "budgets · exact",
    position: [1.05, 1.85, 0.45],
    radius: 0.07,
    tone: "gold",
    labelOffset: [0.1, 0.42, 0],
  },
  {
    label: "Ledger",
    detail: "paise",
    position: [2.35, -0.05, 1.35],
    radius: 0.08,
    tone: "signal",
    labelOffset: [0.34, 0.32, 0],
  },
];

const EDGES: {
  from: number;
  to: number;
  bend: number;
  speed: number;
  phase: number;
}[] = [
  { from: 0, to: 1, bend: 0.5, speed: 0.2, phase: 0 },
  { from: 1, to: 2, bend: 0.42, speed: 0.14, phase: 0.35 },
  { from: 0, to: 3, bend: 0.5, speed: 0.11, phase: 0.6 },
  { from: 1, to: 4, bend: 0.38, speed: 0.16, phase: 0.15 },
  { from: 4, to: 2, bend: 0.6, speed: 0.09, phase: 0.8 },
  { from: 3, to: 1, bend: 0.6, speed: 0.1, phase: 0.45 },
  { from: 2, to: 5, bend: 0.4, speed: 0.17, phase: 0.2 },
  { from: 0, to: 5, bend: 0.9, speed: 0.07, phase: 0.7 },
  { from: 4, to: 0, bend: 0.3, speed: 0.13, phase: 0.5 },
];

function makeGlowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  if (!context) return null;
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.22, "rgba(255,244,214,0.8)");
  gradient.addColorStop(0.5, "rgba(247,227,174,0.22)");
  gradient.addColorStop(1, "rgba(247,227,174,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeStarGeometry(count: number) {
  const positions = new Float32Array(count * 3);
  for (let index = 0; index < count; index += 1) {
    const radius = 5 + Math.random() * 8;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[index * 3 + 1] = radius * Math.cos(phi) * 0.6;
    positions[index * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.5;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geometry;
}

type EdgeGeometry = {
  curve: THREE.QuadraticBezierCurve3;
  points: THREE.Vector3[];
};

function buildEdges() {
  return EDGES.map(({ from, to, bend }) => {
    const start = new THREE.Vector3(...NODES[from].position);
    const end = new THREE.Vector3(...NODES[to].position);
    const mid = start.clone().add(end).multiplyScalar(0.5);
    const direction = end.clone().sub(start).normalize();
    const normal = new THREE.Vector3(-direction.y, direction.x, 0.35).normalize();
    mid.add(normal.multiplyScalar(bend));
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    return { curve, points: curve.getPoints(52) };
  });
}

function EdgeLines({ edges }: { edges: EdgeGeometry[] }) {
  const lines = useMemo(
    () =>
      edges.map(({ points }, index) => {
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({
          color: index % 3 === 0 ? "#7ce8d4" : "#b08c50",
          transparent: true,
          opacity: index % 3 === 0 ? 0.2 : 0.28,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          toneMapped: false,
        });
        return new THREE.Line(geometry, material);
      }),
    [edges],
  );

  useEffect(
    () => () => {
      lines.forEach((line) => {
        line.geometry.dispose();
        line.material.dispose();
      });
    },
    [lines],
  );

  return (
    <group>
      {lines.map((line, index) => (
        <primitive key={`edge-${index}`} object={line} />
      ))}
    </group>
  );
}

function Pulse({
  curve,
  speed,
  phase,
  reduced,
  texture,
}: {
  curve: THREE.QuadraticBezierCurve3;
  speed: number;
  phase: number;
  reduced: boolean;
  texture: THREE.Texture | null;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.SpriteMaterial>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = reduced ? 0.4 : state.clock.elapsedTime;
    const t = (time * speed + phase) % 1;
    const point = curve.getPointAt(t);
    groupRef.current.position.copy(point);
    if (materialRef.current) {
      const fade = Math.sin(t * Math.PI);
      materialRef.current.opacity = 0.25 + fade * 0.7;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[0.035, 10, 10]} />
        <meshBasicMaterial color="#eafff9" toneMapped={false} />
      </mesh>
      {texture ? (
        <sprite scale={0.62}>
          <spriteMaterial
            ref={materialRef}
            map={texture}
            color="#9cf5e5"
            transparent
            opacity={0.8}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </sprite>
      ) : null}
    </group>
  );
}

function Node({
  spec,
  texture,
  reduced,
  showLabel,
}: {
  spec: NodeSpec;
  texture: THREE.Texture | null;
  reduced: boolean;
  showLabel: boolean;
}) {
  const ringRef = useRef<THREE.Group>(null);
  const tone = spec.tone === "signal" ? "#9cf5e5" : "#f7e3ae";

  useFrame((state, delta) => {
    if (reduced || !ringRef.current) return;
    ringRef.current.rotation.z += delta * 0.14;
    ringRef.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.27 + spec.position[0]) * 0.45;
  });

  return (
    <group position={spec.position}>
      {texture ? (
        <sprite scale={spec.radius * 13}>
          <spriteMaterial
            map={texture}
            color={tone}
            transparent
            opacity={0.55}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </sprite>
      ) : null}

      <mesh>
        <sphereGeometry args={[spec.radius, 24, 24]} />
        <meshBasicMaterial color={tone} toneMapped={false} />
      </mesh>

      <group ref={ringRef}>
        <mesh rotation={[Math.PI / 2.2, 0.3, 0]}>
          <torusGeometry args={[spec.radius * 3.1, 0.0022, 3, 84]} />
          <meshBasicMaterial
            color={tone}
            transparent
            opacity={0.55}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
        <mesh rotation={[Math.PI / 1.7, -0.4, 0.9]}>
          <torusGeometry args={[spec.radius * 4.4, 0.0016, 3, 84]} />
          <meshBasicMaterial
            color="#d6b073"
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>

      {showLabel ? (
        <Html
          position={spec.labelOffset}
          center
          style={{ pointerEvents: "none", userSelect: "none" }}
          zIndexRange={[4, 0]}
        >
          <span
            className="flex items-center gap-2 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.24em]"
            style={{ color: spec.tone === "signal" ? "#a9f5e8" : "#e7d6b0" }}
          >
            <span
              className="inline-block h-[3px] w-[3px] rounded-full"
              style={{ backgroundColor: tone }}
            />
            {spec.label}
            <span className="text-[11px] tracking-[0.16em] opacity-40">
              {spec.detail}
            </span>
          </span>
        </Html>
      ) : null}
    </group>
  );
}

function Field({
  reduced,
  low,
  active,
}: {
  reduced: boolean;
  low: boolean;
  active: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const { size } = useThree();
  const edges = useMemo(buildEdges, []);
  const stars = useMemo(() => makeStarGeometry(low ? 160 : 620), [low]);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);

  useEffect(() => {
    setTexture(makeGlowTexture());
  }, []);

  useEffect(() => {
    if (reduced) return;
    const onPointer = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => {
      scroll.current = Math.min(
        1.4,
        window.scrollY / Math.max(window.innerHeight, 1),
      );
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduced]);

  useFrame((_, delta) => {
    const root = rootRef.current;
    if (!root || reduced) return;

    const targetY = pointer.current.x * 0.22;
    const targetX = pointer.current.y * -0.12 + scroll.current * 0.28;
    root.rotation.y = THREE.MathUtils.damp(
      root.rotation.y,
      targetY + scroll.current * 0.34,
      2.2,
      delta,
    );
    root.rotation.x = THREE.MathUtils.damp(
      root.rotation.x,
      targetX,
      2.2,
      delta,
    );
    root.position.y = THREE.MathUtils.damp(
      root.position.y,
      scroll.current * 0.7,
      1.8,
      delta,
    );
  });

  const isDesktop = size.width >= 1024;
  const isPhone = size.width < 560;
  const offsetX = isDesktop ? 0.55 : isPhone ? 0 : 0.2;
  const offsetY = isDesktop ? 0.1 : isPhone ? 1.55 : 0.9;
  const scale = isPhone ? 0.74 : isDesktop ? 1 : 0.86;

  if (!active) return null;

  return (
    <group ref={rootRef}>
      <group position={[offsetX, offsetY, 0]} scale={scale}>
        {texture ? (
          <sprite position={[1.1, 0.2, -2.4]} scale={11}>
            <spriteMaterial
              map={texture}
              color="#c9a35b"
              transparent
              opacity={0.28}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </sprite>
        ) : null}

        <EdgeLines edges={edges} />

        {NODES.map((spec) => (
          <Node
            key={spec.label}
            spec={spec}
            texture={texture}
            reduced={reduced}
            showLabel={!low}
          />
        ))}

        {edges.map((edge, index) => (
          <Pulse
            key={`pulse-${index}`}
            curve={edge.curve}
            speed={EDGES[index].speed}
            phase={EDGES[index].phase}
            reduced={reduced}
            texture={texture}
          />
        ))}

        <gridHelper
          args={[18, 30, "#2a2419", "#161a20"]}
          position={[0.8, -3.3, 0]}
          rotation={[0, 0.3, 0]}
          material-transparent
          material-opacity={0.5}
          material-depthWrite={false}
        />
      </group>

      <points geometry={stars} frustumCulled={false}>
        <pointsMaterial
          color="#b9ab8d"
          size={0.026}
          sizeAttenuation
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>
    </group>
  );
}

export default function HeroScene({ active = true }: { active?: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [low, setLow] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    setLow(query.matches);
    const update = () => setLow(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0.6, 0, 9], fov: 40 }}
        dpr={[1, low ? 1.35 : 1.75]}
        frameloop={reduced ? "demand" : active ? "always" : "never"}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ pointerEvents: "none" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <Field reduced={reduced} low={low} active={active} />
      </Canvas>
    </div>
  );
}
