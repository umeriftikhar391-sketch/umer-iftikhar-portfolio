"use client";

// Lightweight WebGL "ink mesh" behind the hero (≈2KB, no three.js).
// Starts on idle, renders at half resolution, ~30fps, pauses off-screen / hidden tab,
// and is skipped entirely for prefers-reduced-motion or no WebGL (CSS gradient stays as fallback).
import { useEffect, useRef } from "react";

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;uniform float k;
vec3 paper=vec3(.961,.949,.925);vec3 red=vec3(.898,.224,.208);vec3 warm=vec3(.976,.812,.706);
float blob(vec2 p,vec2 c,float s){vec2 d=p-c;return exp(-dot(d,d)/s);}
void main(){
  vec2 uv=gl_FragCoord.xy/r;float a=r.x/r.y;vec2 p=vec2(uv.x*a,uv.y);
  float T=t*.07;
  vec2 q=p+.12*vec2(sin(p.y*3.1+T*2.),cos(p.x*2.4-T*1.6));
  float ax=a>1.?a*.80:a*.85;
  float b1=blob(q,vec2(ax+.07*sin(T*1.3),.70+.07*cos(T)),.085);
  float b2=blob(q,vec2(ax*.82+.09*cos(T*.9),.22+.06*sin(T*1.7)),.05);
  float b3=blob(q,vec2(a*1.02,.40+.10*sin(T*.7)),.13);
  vec3 col=mix(paper,warm,clamp(b3*.6,0.,1.));
  col=mix(col,red,clamp((b1*.6+b2*.38)*k,0.,1.));
  gl_FragColor=vec4(col,1.);
}`;

export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Phones get the static CSS gradient (cheaper, near-identical look).
    const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
    if (!matchMedia("(min-width: 768px) and (pointer: fine)").matches || conn?.saveData) return;
    const canvas = ref.current;
    if (!canvas) return;
    let raf = 0;
    let visible = true;
    let disposed = false;
    let last = 0;

    const start = () => {
      if (disposed) return;
      const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
      if (!gl) return;
      const sh = (type: number, src: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "p");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const uR = gl.getUniformLocation(prog, "r");
      const uT = gl.getUniformLocation(prog, "t");
      const uK = gl.getUniformLocation(prog, "k");

      const resize = () => {
        const scale = 0.5;
        const w = Math.max(1, Math.floor(canvas.clientWidth * scale));
        const h = Math.max(1, Math.floor(canvas.clientHeight * scale));
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uR, w, h);
        gl.uniform1f(uK, w / h < 1 ? 0.45 : 0.85); // gentler on portrait screens where text sits on top
      };
      resize();
      window.addEventListener("resize", resize);

      const t0 = performance.now();
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        if (!visible || document.hidden || now - last < 33) return;
        last = now;
        gl.uniform1f(uT, (now - t0) / 1000);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      raf = requestAnimationFrame(frame);
      canvas.dataset.ready = "true";

      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(canvas);
      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
        io.disconnect();
      };
    };

    let cleanup = () => {};
    const ric = (window as unknown as { requestIdleCallback?: (f: () => void, o?: object) => number }).requestIdleCallback;
    let handle = 0;
    const schedule = () => { handle = ric ? ric(start, { timeout: 2500 }) : window.setTimeout(start, 800); };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      disposed = true;
      cleanup();
      if (!ric) clearTimeout(handle);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-[1400ms] data-[ready=true]:opacity-100"
    />
  );
}
