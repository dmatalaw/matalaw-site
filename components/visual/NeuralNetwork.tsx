'use client';

import { useEffect, useRef } from 'react';
import type * as THREE from 'three';
import { playHum } from '@/lib/visual/network-sound';

/**
 * Animated 3D neural network (three.js, WebGL).
 *
 * - Layers of glowing nodes connected by faint links; signals travel layer to layer and light up nodes.
 * - The network slowly rotates and follows the pointer (parallax).
 * - Decorative only: aria-hidden. Honors prefers-reduced-motion (renders one still frame).
 * - Pauses when off-screen or when the tab is hidden; three.js is loaded lazily so it never blocks first paint.
 * - If WebGL is unavailable, nothing renders and the static fallback (children) stays visible.
 */
export function NeuralNetwork({
  variant = 'hero',
  className = '',
  children,
}: {
  variant?: 'hero' | 'ambient';
  className?: string;
  children?: React.ReactNode;
}) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import('three');
      if (disposed) return;

      const testCanvas = document.createElement('canvas');
      if (!(testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'))) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const ambient = variant === 'ambient';

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.setAttribute('aria-hidden', 'true');
      renderer.domElement.className = 'nn-canvas';
      host.appendChild(renderer.domElement);
      host.classList.add('nn-ready');

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x0c1a2e, ambient ? 0.045 : 0.035);
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.set(0, 0, ambient ? 15 : 13);

      const root = new THREE.Group();
      scene.add(root);

      // ---- Nodes: layers of points on discs, like a deep network seen in 3D ----
      const layerSizes = ambient ? [10, 16, 20, 16, 10] : [8, 14, 18, 18, 14, 8];
      const spacing = ambient ? 3.2 : 2.3;
      const nodes: { pos: THREE.Vector3; layer: number }[] = [];
      layerSizes.forEach((n, li) => {
        const x = (li - (layerSizes.length - 1) / 2) * spacing;
        const radius = 1.1 + n * 0.13;
        for (let i = 0; i < n; i++) {
          // Golden-angle spiral → even, organic distribution on each layer disc.
          const t = (i + 0.5) / n;
          const r = Math.sqrt(t) * radius;
          const a = i * 2.39996;
          nodes.push({ pos: new THREE.Vector3(x + (Math.random() - 0.5) * 0.35, Math.cos(a) * r, Math.sin(a) * r), layer: li });
        }
      });

      const nodeGeo = new THREE.BufferGeometry();
      const nodePos = new Float32Array(nodes.length * 3);
      const nodeGlow = new Float32Array(nodes.length);
      nodes.forEach((n, i) => nodePos.set([n.pos.x, n.pos.y, n.pos.z], i * 3));
      nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePos, 3));
      nodeGeo.setAttribute('glow', new THREE.BufferAttribute(nodeGlow, 1));

      const nodeMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uSize: { value: 0 }, uTime: { value: 0 } },
        vertexShader: `
          attribute float glow; varying float vGlow; uniform float uSize; uniform float uTime;
          void main(){
            vGlow = glow;
            vec4 mv = modelViewMatrix * vec4(position,1.0);
            float pulse = 1.0 + 0.15*sin(uTime*1.6 + position.y*2.0 + position.z);
            gl_PointSize = uSize * (1.0 + glow*1.6) * pulse / -mv.z;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          varying float vGlow;
          void main(){
            vec2 c = gl_PointCoord - 0.5; float d = length(c);
            float core = smoothstep(0.5, 0.0, d);
            float halo = smoothstep(0.5, 0.15, d) * 0.6;
            vec3 base = mix(vec3(0.62,0.72,0.96), vec3(0.9,0.94,1.0), vGlow);
            float a = (core*0.9 + halo) * (0.55 + vGlow*0.9);
            if (a < 0.01) discard;
            gl_FragColor = vec4(base, a);
          }`,
      });
      root.add(new THREE.Points(nodeGeo, nodeMat));

      // ---- Links between adjacent layers (sparse, nearest neighbours) ----
      const links: [number, number][] = [];
      for (let li = 0; li < layerSizes.length - 1; li++) {
        const a = nodes.map((n, i) => [n, i] as const).filter(([n]) => n.layer === li);
        const b = nodes.map((n, i) => [n, i] as const).filter(([n]) => n.layer === li + 1);
        for (const [na, ia] of a) {
          const sorted = [...b].sort((p, q) => p[0].pos.distanceTo(na.pos) - q[0].pos.distanceTo(na.pos));
          for (const [, ib] of sorted.slice(0, ambient ? 3 : 4)) links.push([ia, ib]);
        }
      }
      const linkPos = new Float32Array(links.length * 6);
      links.forEach(([i, j], k) => {
        linkPos.set([nodes[i].pos.x, nodes[i].pos.y, nodes[i].pos.z, nodes[j].pos.x, nodes[j].pos.y, nodes[j].pos.z], k * 6);
      });
      const linkGeo = new THREE.BufferGeometry();
      linkGeo.setAttribute('position', new THREE.BufferAttribute(linkPos, 3));
      const linkMat = new THREE.LineBasicMaterial({
        color: 0x9db7f5,
        transparent: true,
        opacity: ambient ? 0.1 : 0.16,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      root.add(new THREE.LineSegments(linkGeo, linkMat));

      /** Fraction of a link after which the target node starts to light up. */
      const GROW_FROM = 0.7;
      /** Glow decay per second (full glow fades in 1 / GLOW_DECAY seconds). */
      const GLOW_DECAY = 0.45;

      // ---- Signals: bright particles travelling along links, layer by layer ----
      const outgoing = new Map<number, number[]>();
      links.forEach(([i], k) => outgoing.set(i, [...(outgoing.get(i) ?? []), k]));
      const signalCount = ambient ? 30 : 48;
      const signals = Array.from({ length: signalCount }, () => ({ link: 0, t: Math.random(), speed: 0, sounded: false }));
      const firstLayer = nodes.map((n, i) => (n.layer === 0 ? i : -1)).filter((i) => i >= 0);
      const startSignal = (s: (typeof signals)[number], from?: number) => {
        const origin = from ?? firstLayer[Math.floor(Math.random() * firstLayer.length)];
        const options = outgoing.get(origin);
        if (!options?.length) return startSignal(s);
        s.link = options[Math.floor(Math.random() * options.length)];
        s.t = 0;
        s.sounded = false;
        s.speed = 0.16 + Math.random() * 0.18; // slow, calm impulses (about 3–6 s per link)
      };
      signals.forEach((s) => {
        // Spread the initial signals across all layers so the network looks busy from the first frame.
        const origins = [...outgoing.keys()];
        startSignal(s, origins[Math.floor(Math.random() * origins.length)]);
        s.t = Math.random();
        s.sounded = s.t > GROW_FROM;
      });
      const sigGeo = new THREE.BufferGeometry();
      const sigPos = new Float32Array(signalCount * 3);
      sigGeo.setAttribute('position', new THREE.BufferAttribute(sigPos, 3));
      const sigMat = new THREE.PointsMaterial({
        color: 0xeef3ff,
        size: ambient ? 0.12 : 0.14,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        map: (() => {
          const c = document.createElement('canvas');
          c.width = c.height = 64;
          const g = c.getContext('2d')!;
          const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
          grd.addColorStop(0, 'rgba(255,255,255,1)');
          grd.addColorStop(0.3, 'rgba(160,240,230,0.8)');
          grd.addColorStop(1, 'rgba(111,211,199,0)');
          g.fillStyle = grd;
          g.fillRect(0, 0, 64, 64);
          return new THREE.CanvasTexture(c);
        })(),
      });
      root.add(new THREE.Points(sigGeo, sigMat));

      // ---- Dust: distant particles for depth ----
      const dustGeo = new THREE.BufferGeometry();
      const dust = new Float32Array(600 * 3);
      for (let i = 0; i < dust.length; i++) dust[i] = (Math.random() - 0.5) * 30;
      dustGeo.setAttribute('position', new THREE.BufferAttribute(dust, 3));
      const dustPts = new THREE.Points(
        dustGeo,
        new THREE.PointsMaterial({ color: 0x5b7aa0, size: 0.04, transparent: true, opacity: 0.5, depthWrite: false }),
      );
      scene.add(dustPts);

      root.rotation.set(0.25, -0.6, 0.05);

      // ---- Sizing ----
      const resize = () => {
        const w = host.clientWidth || 1;
        const h = host.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // Keep the whole network in view on narrow screens.
        camera.position.z = (ambient ? 15 : 13) * Math.max(1, 1.15 / camera.aspect);
        camera.updateProjectionMatrix();
        nodeMat.uniforms.uSize.value = (ambient ? 150 : 190) * renderer.getPixelRatio() * Math.min(1, h / 520 + 0.35);
      };
      const ro = new ResizeObserver(resize);
      ro.observe(host);
      resize();

      // ---- Pointer parallax ----
      const target = { x: 0, y: 0 };
      const onPointer = (e: PointerEvent) => {
        const r = host.getBoundingClientRect();
        target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
        target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      };
      window.addEventListener('pointermove', onPointer, { passive: true });

      // ---- Animation loop ----
      const clock = new THREE.Clock();
      const glowAttr = nodeGeo.getAttribute('glow') as THREE.BufferAttribute;
      const sigAttr = sigGeo.getAttribute('position') as THREE.BufferAttribute;
      let raf = 0;
      let visible = true;

      const step = (dt: number, time: number) => {
        nodeMat.uniforms.uTime.value = time;
        for (let i = 0; i < nodeGlow.length; i++) nodeGlow[i] = Math.max(0, nodeGlow[i] - dt * GLOW_DECAY);
        signals.forEach((s, k) => {
          s.t += dt * s.speed;
          const j = links[s.link][1];
          // The target node's light grows as the impulse approaches (last part of the link)…
          if (s.t > GROW_FROM) {
            nodeGlow[j] = Math.max(nodeGlow[j], Math.min(1, (s.t - GROW_FROM) / (1 - GROW_FROM)));
            if (!s.sounded) {
              s.sounded = true;
              // …and the hum swells over the same time, then fades exactly as the glow decays.
              if (!ambient && !reduced)
                playHum((1 - GROW_FROM) / s.speed, 1 / GLOW_DECAY, nodes[j].layer / Math.max(1, layerSizes.length - 1));
            }
          }
          if (s.t >= 1) {
            nodeGlow[j] = 1;
            if (outgoing.has(j)) startSignal(s, j);
            else startSignal(s);
          }
          const a = nodes[links[s.link][0]].pos;
          const b = nodes[links[s.link][1]].pos;
          const t = Math.min(s.t, 1);
          sigPos[k * 3] = a.x + (b.x - a.x) * t;
          sigPos[k * 3 + 1] = a.y + (b.y - a.y) * t;
          sigPos[k * 3 + 2] = a.z + (b.z - a.z) * t;
        });
        glowAttr.needsUpdate = true;
        sigAttr.needsUpdate = true;
        root.rotation.y += dt * 0.08;
        root.rotation.x += (0.25 + target.y * 0.18 - root.rotation.x) * 0.04;
        root.position.x += (target.x * 0.5 - root.position.x) * 0.03;
        dustPts.rotation.y -= dt * 0.01;
      };

      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!visible || document.hidden) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        step(dt, clock.elapsedTime);
        renderer.render(scene, camera);
      };

      if (reduced) {
        // One still, "mid-thought" frame.
        for (let i = 0; i < 40; i++) step(0.03, i * 0.03);
        renderer.render(scene, camera);
      } else {
        loop();
      }

      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) clock.getDelta();
      });
      io.observe(host);

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener('pointermove', onPointer);
        scene.traverse((o) => {
          const m = o as THREE.Mesh;
          m.geometry?.dispose?.();
          const mat = m.material as THREE.Material | THREE.Material[] | undefined;
          (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
        });
        renderer.dispose();
        renderer.domElement.remove();
        host.classList.remove('nn-ready');
      };
    })().catch(() => {
      /* decorative: fail silently and keep the fallback */
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [variant]);

  return (
    <div ref={hostRef} className={`nn nn--${variant} ${className}`.trim()} aria-hidden="true">
      {children && <div className="nn-fallback">{children}</div>}
    </div>
  );
}
