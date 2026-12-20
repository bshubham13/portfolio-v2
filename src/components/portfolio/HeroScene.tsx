"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/lib/motion";

const NOISE_GLSL = `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

const ORB_VERTEX = `
uniform float uTime;
uniform float uIntensity;
varying vec3 vWorldPos;
varying float vNoise;

${NOISE_GLSL}

void main() {
  vec3 p = position;
  float n1 = snoise(p * 1.45 + vec3(uTime * 0.16, uTime * 0.09, -uTime * 0.12));
  float n2 = snoise(p * 3.1 - vec3(uTime * 0.1, 0.0, uTime * 0.07));
  float displacement = (n1 * 0.2 + n2 * 0.055) * uIntensity;
  p += normal * displacement;
  vNoise = n1;
  vec4 world = modelMatrix * vec4(p, 1.0);
  vWorldPos = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const ORB_FRAGMENT = `
uniform float uTime;
varying vec3 vWorldPos;
varying float vNoise;

void main() {
  vec3 dx = dFdx(vWorldPos);
  vec3 dy = dFdy(vWorldPos);
  vec3 n = normalize(cross(dx, dy));
  vec3 viewDir = normalize(cameraPosition - vWorldPos);

  vec3 lightA = normalize(vec3(-0.55, 0.9, 0.7));
  vec3 lightB = normalize(vec3(0.8, -0.35, 0.45));

  float diffuseA = max(dot(n, lightA), 0.0);
  float diffuseB = max(dot(n, lightB), 0.0);
  float fresnel = pow(1.0 - clamp(dot(n, viewDir), 0.0, 1.0), 2.35);

  vec3 halfA = normalize(lightA + viewDir);
  float specular = pow(max(dot(n, halfA), 0.0), 54.0);

  vec3 deep = vec3(0.052, 0.036, 0.016);
  vec3 bronze = vec3(0.37, 0.26, 0.105);
  vec3 gold = vec3(0.82, 0.62, 0.29);
  vec3 bright = vec3(1.0, 0.9, 0.66);

  float veins = sin(vNoise * 6.5 + vWorldPos.y * 3.2 + uTime * 0.5) * 0.5 + 0.5;
  veins = pow(veins, 3.0);

  vec3 color = mix(deep, bronze, diffuseA * 0.9 + 0.16);
  color = mix(color, gold, diffuseB * 0.42);
  color += bright * specular * 1.05;
  color += gold * fresnel * 0.95;
  color += bright * veins * (0.07 + fresnel * 0.2);

  float scan = smoothstep(0.032, 0.0, abs(fract(vWorldPos.y * 0.52 - uTime * 0.055) - 0.5));
  color += bright * scan * 0.18;

  gl_FragColor = vec4(color, 1.0);
}
`;

const GLOW_VERTEX = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const GLOW_FRAGMENT = `
uniform vec3 uColor;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  float a = pow(max(0.0, 1.0 - d), 3.0);
  gl_FragColor = vec4(uColor, a * uOpacity);
}
`;

const PARTICLE_VERTEX = `
uniform float uTime;
uniform float uPixelRatio;
attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
varying float vAlpha;

void main() {
  vec3 p = position;
  p.y += sin(uTime * aSpeed + aPhase) * 0.22;
  p.x += cos(uTime * aSpeed * 0.72 + aPhase) * 0.16;
  p.z += sin(uTime * aSpeed * 0.5 + aPhase * 1.7) * 0.12;

  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = aSize * uPixelRatio * (10.0 / max(-mvPosition.z, 0.2));
  gl_Position = projectionMatrix * mvPosition;
  vAlpha = 0.3 + 0.7 * abs(sin(uTime * aSpeed * 1.3 + aPhase));
}
`;

const PARTICLE_FRAGMENT = `
uniform float uOpacity;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  a *= a;
  gl_FragColor = vec4(1.0, 0.82, 0.52, a * vAlpha * uOpacity);
}
`;

function makeParticleGeometry(count: number, spread: number, sizeRange: [number, number]) {
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);

  for (let i = 0; i < count; i += 1) {
    const radius = spread * (0.35 + Math.random() * 0.65);
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.cos(phi) * 0.82;
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.75;
    sizes[i] = sizeRange[0] + Math.random() * (sizeRange[1] - sizeRange[0]);
    phases[i] = Math.random() * Math.PI * 2;
    speeds[i] = 0.12 + Math.random() * 0.5;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geometry.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
  return geometry;
}

type SceneProps = {
  reduced: boolean;
  low: boolean;
};

function Orb({ reduced, low }: SceneProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uIntensity: { value: 1 } }),
    [],
  );

  useFrame((state, delta) => {
    const material = materialRef.current;
    if (material) {
      material.uniforms.uTime.value = reduced ? 1.2 : state.clock.elapsedTime;
    }
    if (!reduced) {
      if (meshRef.current) {
        meshRef.current.rotation.y += delta * 0.055;
        meshRef.current.rotation.x =
          Math.sin(state.clock.elapsedTime * 0.13) * 0.12;
      }
      if (shellRef.current) {
        shellRef.current.rotation.y -= delta * 0.085;
        shellRef.current.rotation.z += delta * 0.025;
      }
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.34, low ? 3 : 5]} />
        <shaderMaterial
          ref={materialRef}
          uniforms={uniforms}
          vertexShader={ORB_VERTEX}
          fragmentShader={ORB_FRAGMENT}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={shellRef} scale={1.16}>
        <icosahedronGeometry args={[1.34, 1]} />
        <meshBasicMaterial
          color="#d9b06a"
          wireframe
          transparent
          opacity={0.055}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function Glow({
  position,
  scale,
  color,
  opacity,
}: {
  position: [number, number, number];
  scale: number;
  color: string;
  opacity: number;
}) {
  const uniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
    }),
    [color, opacity],
  );

  return (
    <mesh position={position} scale={scale}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={GLOW_VERTEX}
        fragmentShader={GLOW_FRAGMENT}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

function Rings({ reduced, low }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const satelliteA = useRef<THREE.Group>(null);
  const satelliteB = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (reduced) return;
    if (groupRef.current) {
      groupRef.current.rotation.z += delta * 0.035;
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.16) * 0.14;
    }
    if (satelliteA.current) satelliteA.current.rotation.z += delta * 0.22;
    if (satelliteB.current) satelliteB.current.rotation.z -= delta * 0.16;
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[Math.PI / 2.35, 0.18, 0.1]}>
        <torusGeometry args={[2.25, 0.0035, 4, low ? 90 : 220]} />
        <meshBasicMaterial
          color="#d9b06a"
          transparent
          opacity={0.4}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh rotation={[Math.PI / 1.65, -0.4, 0.8]}>
        <torusGeometry args={[2.62, 0.0028, 4, low ? 90 : 220]} />
        <meshBasicMaterial
          color="#a97f3c"
          transparent
          opacity={0.26}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh rotation={[Math.PI / 3.1, 1.1, -0.3]}>
        <torusGeometry args={[1.95, 0.0022, 4, low ? 80 : 180]} />
        <meshBasicMaterial
          color="#f0d69a"
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <group rotation={[Math.PI / 2.35, 0.18, 0.1]}>
        <group ref={satelliteA}>
          <mesh position={[2.25, 0, 0]}>
            <sphereGeometry args={[0.022, 12, 12]} />
            <meshBasicMaterial color="#f6e6bd" toneMapped={false} />
          </mesh>
          <mesh position={[2.25, 0, 0]}>
            <sphereGeometry args={[0.085, 12, 12]} />
            <meshBasicMaterial
              color="#e8c98b"
              transparent
              opacity={0.16}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>

      <group rotation={[Math.PI / 1.65, -0.4, 0.8]}>
        <group ref={satelliteB}>
          <mesh position={[2.62, 0, 0]}>
            <sphereGeometry args={[0.016, 12, 12]} />
            <meshBasicMaterial color="#d9b06a" toneMapped={false} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function ParticleField({
  count,
  spread,
  sizeRange,
  reduced,
  opacity = 1,
}: {
  count: number;
  spread: number;
  sizeRange: [number, number];
  reduced: boolean;
  opacity?: number;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();
  const [minSize, maxSize] = sizeRange;
  const geometry = useMemo(
    () => makeParticleGeometry(count, spread, [minSize, maxSize]),
    [count, spread, minSize, maxSize],
  );
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(viewport.dpr, 2) },
      uOpacity: { value: opacity },
    }),
    [viewport.dpr, opacity],
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = reduced
        ? 2
        : state.clock.elapsedTime;
    }
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={PARTICLE_VERTEX}
        fragmentShader={PARTICLE_FRAGMENT}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}

function Scene({ reduced, low }: SceneProps) {
  const { size } = useThree();
  const parallaxRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  useFrame((_, delta) => {
    if (reduced || !parallaxRef.current) return;
    const targetY = pointer.current.x * 0.2;
    const targetX = pointer.current.y * -0.1;
    parallaxRef.current.rotation.y = THREE.MathUtils.damp(
      parallaxRef.current.rotation.y,
      targetY,
      2.4,
      delta,
    );
    parallaxRef.current.rotation.x = THREE.MathUtils.damp(
      parallaxRef.current.rotation.x,
      targetX,
      2.4,
      delta,
    );
  });

  const isDesktop = size.width >= 1024;
  const isPhone = size.width < 520;
  const offsetX = isDesktop ? 1.62 : 0;
  const offsetY = isDesktop ? 0.12 : isPhone ? 0.5 : 0.3;
  const scale = isPhone ? 0.78 : isDesktop ? 1 : 0.88;

  return (
    <group ref={parallaxRef}>
      <group position={[offsetX, offsetY, 0]} scale={scale}>
        <Glow
          position={[0, 0, -2.4]}
          scale={8.5}
          color="#c9a35b"
          opacity={0.3}
        />
        <Glow
          position={[1.4, -1.1, -1.2]}
          scale={4.2}
          color="#f0d69a"
          opacity={0.14}
        />
        <Orb reduced={reduced} low={low} />
        <Rings reduced={reduced} low={low} />
      </group>

      <ParticleField
        count={low ? 150 : 760}
        spread={8.2}
        sizeRange={[0.55, 1.9]}
        reduced={reduced}
      />
      <ParticleField
        count={low ? 16 : 54}
        spread={4.6}
        sizeRange={[7, 15]}
        reduced={reduced}
        opacity={0.16}
      />
    </group>
  );
}

export default function HeroScene({ active = true }: { active?: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [low, setLow] = useStateLow();

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7.4], fov: 42 }}
        dpr={[1, low ? 1.35 : 1.8]}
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
        <Scene reduced={reduced} low={low} />
      </Canvas>
    </div>
  );
}

function useStateLow() {
  const [low, setLow] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    setLow(query.matches);
    const update = () => setLow(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return [low, setLow] as const;
}