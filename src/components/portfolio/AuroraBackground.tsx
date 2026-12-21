"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const VERTEX_SHADER = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = vUv;
  vec2 p = uv;
  p.x *= uRes.x / max(uRes.y, 1.0);

  float t = uTime * 0.045;
  vec2 q = vec2(
    fbm(p * 1.25 + vec2(t, 0.0)),
    fbm(p * 1.25 + vec2(5.2, -t))
  );
  vec2 r = vec2(
    fbm(p * 1.55 + q * 1.5 + vec2(1.7, 9.2) + t * 0.6),
    fbm(p * 1.55 + q * 1.5 + vec2(8.3, 2.8) - t * 0.35)
  );

  float f = fbm(p * 0.95 + r * 1.7);
  float band = smoothstep(0.38, 0.92, f);

  float ribbon = band * smoothstep(
    1.06,
    0.14,
    length((uv - vec2(0.73, 0.36)) * vec2(1.0, 1.38))
  );

  vec3 base = mix(
    vec3(0.016, 0.020, 0.034),
    vec3(0.036, 0.045, 0.064),
    smoothstep(0.0, 1.0, uv.y)
  );

  vec3 gold = vec3(0.72, 0.55, 0.27);
  vec3 amber = vec3(0.95, 0.72, 0.36);
  vec3 col = base;

  col += gold * ribbon * 0.44;
  col += amber * pow(band, 3.0) * 0.22;

  float ribbon2 = smoothstep(0.55, 0.95, fbm(p * 1.4 + vec2(-t * 0.5, 3.1)));
  ribbon2 *= smoothstep(0.92, 0.1, length(uv - vec2(0.15, 0.86)));
  col += gold * ribbon2 * 0.13;
  col += vec3(0.16, 0.55, 0.5) * ribbon2 * 0.05;

  float sweep = sin((uv.x * 1.4 + uv.y * 0.8) * 2.6 + uTime * 0.07) * 0.5 + 0.5;
  col += gold * pow(sweep, 8.0) * 0.032;

  float mouseGlow = smoothstep(0.62, 0.0, distance(uv, uMouse));
  col += gold * mouseGlow * 0.05;

  col *= 1.0 - smoothstep(0.32, 0.95, length(uv - 0.5)) * 0.78;
  col += (hash21(uv * uRes + fract(uTime)) - 0.5) * 0.017;

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });

    if (!gl) return;

    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vertex || !fragment) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );

    const position = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "uRes");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uMouse = gl.getUniformLocation(program, "uMouse");

    const reduced = prefersReducedMotion();
    let width = 1;
    let height = 1;
    let frame = 0;
    let running = true;
    const mouse = { x: 0.72, y: 0.4 };
    const target = { x: 0.72, y: 0.4 };

    const resize = () => {
      const scale = window.innerWidth < 768 ? 0.55 : 0.72;
      width = Math.max(1, Math.floor(window.innerWidth * scale));
      height = Math.max(1, Math.floor(window.innerHeight * scale));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      if (reduced) {
        gl.uniform2f(uRes, width, height);
        gl.uniform1f(uTime, 12.0);
        gl.uniform2f(uMouse, mouse.x, mouse.y);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };

    const render = (now: number) => {
      if (!running) return;
      mouse.x += (target.x - mouse.x) * 0.035;
      mouse.y += (target.y - mouse.y) * 0.035;
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, now / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = window.requestAnimationFrame(render);
    };

    const onPointer = (event: PointerEvent) => {
      target.x = event.clientX / window.innerWidth;
      target.y = 1 - event.clientY / window.innerHeight;
    };

    const onVisibility = () => {
      if (reduced) return;
      if (document.hidden) {
        running = false;
        window.cancelAnimationFrame(frame);
      } else if (!running) {
        running = true;
        frame = window.requestAnimationFrame(render);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    if (!reduced) {
      frame = window.requestAnimationFrame(render);
    }

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-20%,transparent_20%,rgba(8,10,16,0.5)_75%)]" />
    </div>
  );
}