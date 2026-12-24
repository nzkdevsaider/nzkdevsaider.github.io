"use client";

import { useEffect, useRef } from "react";

const vertexSource = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const fragmentSource = `
precision mediump float;
uniform vec2 resolution;
uniform vec2 pointer;
uniform float time;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int octave = 0; octave < 4; octave++) {
    value += amplitude * noise(p);
    p *= 2.03;
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution.y;
  vec2 toPointer = uv - pointer * vec2(resolution.x / resolution.y, 1.0);
  float pull = exp(-dot(toPointer, toPointer) * 6.0);
  float t = time * 0.05;
  vec2 warp = vec2(fbm(uv * 1.6 + t), fbm(uv * 1.6 - t + 5.2));
  float flow = fbm(uv * 1.4 + warp * 2.2 + pull * 0.6);

  vec3 deep = vec3(0.235, 0.180, 0.141);
  vec3 earth = vec3(0.361, 0.290, 0.220);
  vec3 clay = vec3(0.549, 0.431, 0.322);
  vec3 amber = vec3(0.706, 0.325, 0.035);

  vec3 color = mix(deep, earth, smoothstep(0.25, 0.5, flow));
  color = mix(color, clay, smoothstep(0.5, 0.75, flow));
  color = mix(color, amber, smoothstep(0.55, 0.9, warp.x) * 0.55);
  color += amber * pull * 0.25;
  color += 0.04 * smoothstep(0.02, 0.0, abs(fract(flow * 9.0) - 0.5));
  gl_FragColor = vec4(color, 1.0);
}`;

const RENDER_SCALE = 0.6;

const compile = (gl: WebGLRenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
};

const LiquidShader = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const host = canvas.parentElement!;
    const gl = canvas.getContext("webgl", { antialias: false });
    if (!gl) return;

    const program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexSource));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentSource));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const resolution = gl.getUniformLocation(program, "resolution");
    const pointer = gl.getUniformLocation(program, "pointer");
    const time = gl.getUniformLocation(program, "time");

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: 0.7, y: 0.6 };
    const eased = { ...target };
    let frame = 0;

    const draw = (now: number) => {
      eased.x += (target.x - eased.x) * 0.05;
      eased.y += (target.y - eased.y) * 0.05;
      gl.uniform2f(pointer, eased.x, eased.y);
      gl.uniform1f(time, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = new ResizeObserver(() => {
      canvas.width = canvas.clientWidth * RENDER_SCALE;
      canvas.height = canvas.clientHeight * RENDER_SCALE;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      if (still) draw(0);
    });
    resize.observe(canvas);

    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    visibility.observe(canvas);

    const follow = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      target.x = (event.clientX - box.left) / box.width;
      target.y = 1 - (event.clientY - box.top) / box.height;
    };
    host.addEventListener("pointermove", follow);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      host.removeEventListener("pointermove", follow);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="shader" />;
};

export default LiquidShader;
