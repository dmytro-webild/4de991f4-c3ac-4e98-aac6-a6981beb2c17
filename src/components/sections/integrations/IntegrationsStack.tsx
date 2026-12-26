import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { motion, useReducedMotion } from "motion/react";
import { Sparkle } from "lucide-react";
import { canUseWebGL, createRenderer, releaseRenderer } from "@/components/kit/webgl";
import { FilmWaves, waveGlsl } from "@/components/kit/filmWaves";
import { frameBudget } from "@/components/kit/frameBudget";
import { useKitMotion } from "@/components/kit/kitMotion";
import { createToolTileCanvas, STACK_TOOLS } from "./toolLogos";
import ToolLogoSvg from "./ToolLogoSvg";

type IntegrationsStackProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  length?: number;
  className?: string;
};

const RADIUS = 5.2;
const FILL = 0.8;
const RING_GAP = 0.36;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const cleanWord = (word: string) => word.toLowerCase().replace(/[.,!?;:]+$/, "");

function makeRoundedMask() {
  const w = 640;
  const h = 400;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.roundRect(2, 2, w - 4, h - 4, 28);
    ctx.fill();
  }
  return new THREE.CanvasTexture(canvas);
}

function makeCurvedScreen(width: number, height: number) {
  const geometry = new THREE.PlaneGeometry(width, height, 28, 14);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const phi = pos.getX(i) / RADIUS;
    pos.setX(i, Math.sin(phi) * RADIUS);
    pos.setZ(i, RADIUS - Math.cos(phi) * RADIUS);
  }
  geometry.computeBoundingSphere();
  return geometry;
}

const readThemeToken = (el: HTMLElement, name: string, fallback: string) => {
  const value = getComputedStyle(el).getPropertyValue(name).trim();
  return value || fallback;
};

function TunnelHeading({
  text,
  muted,
  className = "",
}: {
  text: string;
  muted?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const words = text.split(/\s+/).filter(Boolean);
  const target = (muted ?? "").split(/\s+/).filter(Boolean).map(cleanWord);
  const start = target.length
    ? words.findIndex((_, i) =>
        target.every((t, j) => words[i + j] !== undefined && cleanWord(words[i + j]) === t),
      )
    : -1;
  const isMuted = (i: number) => start >= 0 && i >= start && i < start + target.length;

  return (
    <motion.h2
      initial={reduce ? false : "hide"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      aria-label={text}
      className={`text-balance ${className}`}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="mr-[0.24em] -mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom last:mr-0"
        >
          <motion.span
            className={isMuted(i) ? "inline-block text-white/55" : "inline-block text-white"}
            variants={{ hide: { y: "105%" }, show: { y: "0%" } }}
            transition={{ duration: base, ease, delay: i * 0.04 }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

export default function IntegrationsStack({
  label = "Works with your stack",
  title = "Plugs into the tools you already pay for.",
  mutedTitle = "you already pay for.",
  description = "No rip-and-replace and no messy migration project. NuvaLuxe connects to your calendar, inbox, phone, and CRM so appointments start landing cleanly from day one.",
  length = 2.6,
  className = "",
}: IntegrationsStackProps) {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();
  const [webglReady, setWebglReady] = useState<boolean>(() => !reduce && canUseWebGL());
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  const showTunnel = !reduce && webglReady;

  useEffect(() => {
    if (!showTunnel) return;
    const host = canvasHostRef.current;
    const section = sectionRef.current;
    if (!host || !section) return;

    const renderer = createRenderer({ antialias: true, powerPreference: "high-performance" });
    if (!renderer) {
      setWebglReady(false);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const perRing = isMobile ? 8 : 10;
    const ringCount = isMobile ? 11 : 14;

    const slotAngle = (Math.PI * 2) / perRing;
    const panelW = RADIUS * slotAngle * FILL;
    const panelH = panelW / 1.6;
    const ringStep = panelH * (1 + RING_GAP);
    const topY = 0;
    const floorY = topY - ringCount * ringStep - 0.6;

    const root = document.documentElement;
    const deepColor = readThemeToken(root, "--deep", "#0b0b0a");
    const accentColor = readThemeToken(root, "--accent", "#c9a227");
    const inkColor = readThemeToken(root, "--background", "#fbfaf8");

    const tone = new THREE.Color(deepColor);
    const bg = getComputedStyle(section).backgroundColor;
    if (bg.startsWith("rgb(")) tone.setStyle(bg);

    const budget = frameBudget();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(tone, 1);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(tone, 3.5, 25);
    const camera = new THREE.PerspectiveCamera(62, 1, 0.05, 80);

    const shaftGeometry = new THREE.CylinderGeometry(RADIUS + 0.05, RADIUS + 0.05, topY - floorY + 6, 48, 1, true);
    const shaftMaterial = new THREE.MeshBasicMaterial({ color: tone, side: THREE.BackSide, depthTest: false });
    const shaft = new THREE.Mesh(shaftGeometry, shaftMaterial);
    shaft.position.y = (topY + floorY) / 2;
    shaft.renderOrder = 0;
    scene.add(shaft);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const palette = { deep: deepColor, accent: accentColor, ink: inkColor };

    const tileTextures = STACK_TOOLS.map((tool) => {
      const canvas = createToolTileCanvas(tool, palette);
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = maxAnisotropy;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      return { tool, texture, canvas };
    });

    // Repaint tool names once webfont finishes loading so Inter Tight renders sharply on tiles.
    let disposed = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (disposed) return;
        for (const entry of tileTextures) {
          const fresh = createToolTileCanvas(entry.tool, palette);
          const ctx = entry.canvas.getContext("2d");
          if (ctx) {
            ctx.clearRect(0, 0, entry.canvas.width, entry.canvas.height);
            ctx.drawImage(fresh, 0, 0);
            entry.texture.needsUpdate = true;
          }
        }
      });
    }

    const filmWaves = new FilmWaves();
    filmWaves.setScale({
      speed: 1.5,
      wavelength: 0.42,
      height: 0.08,
      reach: 0.22,
      drag: 0.009,
      spacing: 0.05,
      fullSpeed: 4.5,
    });
    const press = { uAspect: { value: 1 }, ...filmWaves.uniforms };
    const addWave = (material: THREE.MeshBasicMaterial) => {
      material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, press);
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", `#include <common>
uniform float uAspect;
${waveGlsl}`)
          .replace(
            "#include <project_vertex>",
            `vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
            vec4 flat_ = projectionMatrix * mvPosition;
            vec2 sp = flat_.xy / flat_.w * vec2(uAspect, 1.0);
            mvPosition.z += waveHeight(sp);
            vec4 clip = projectionMatrix * mvPosition;
            clip.xy += waveDrag(sp) * vec2(1.0 / uAspect, 1.0) * clip.w;
            gl_Position = clip;`,
          );
      };
    };

    const geometry = makeCurvedScreen(panelW, panelH);
    const roundedMask = makeRoundedMask();
    const materials: THREE.MeshBasicMaterial[] = tileTextures.map(({ texture }) => {
      const material = new THREE.MeshBasicMaterial({
        map: texture,
        alphaMap: roundedMask,
        color: 0xffffff,
        transparent: true,
        depthTest: false,
        depthWrite: false,
      });
      addWave(material);
      return material;
    });

    // Distribute tools across rings so identical logos never touch horizontally or diagonally.
    const siteAt: number[][] = [];
    let seed = 11;
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let ring = 0; ring < ringCount; ring++) {
      const row: number[] = [];
      for (let slot = 0; slot < perRing; slot++) {
        const banned = new Set<number>();
        if (slot > 0) banned.add(row[slot - 1]);
        if (slot === perRing - 1) banned.add(row[0]);
        const above = siteAt[ring - 1];
        if (above) {
          const k = ring % 2 === 1 ? [slot, slot + 1] : [slot - 1, slot];
          k.forEach((j) => banned.add(above[(j + perRing) % perRing]));
        }
        const options = STACK_TOOLS.map((_, i) => i).filter((i) => !banned.has(i));
        const pool = options.length ? options : STACK_TOOLS.map((_, i) => i);
        row.push(pool[Math.floor(rand() * pool.length)]);
      }
      siteAt.push(row);
    }

    const rings: THREE.Group[] = [];
    for (let ring = 0; ring < siteAt.length; ring++) {
      const group = new THREE.Group();
      group.position.y = topY - ring * ringStep - panelH / 2;
      for (let slot = 0; slot < perRing; slot++) {
        const mesh = new THREE.Mesh(geometry, materials[siteAt[ring][slot]]);
        const a = slotAngle * slot + (ring % 2) * (slotAngle / 2);
        mesh.position.set(Math.cos(a) * RADIUS, 0, Math.sin(a) * RADIUS);
        mesh.lookAt(0, 0, 0);
        mesh.renderOrder = 10;
        group.add(mesh);
      }
      scene.add(group);
      rings.push(group);
    }

    const twist = rings.map((_, i) => (i % 2 === 0 ? 1 : -1) * (0.3 + (i / ringCount) * 0.42));
    let lastCopy = "";
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const hover = new THREE.Vector2(9, 9);
    const canvasEl = renderer.domElement;

    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
      const rect = canvasEl.getBoundingClientRect();
      hover.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1,
      );
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5) * budget.scale());
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      press.uAspect.value = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const progressFromScroll = () => {
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      return total > 0 ? clamp01(-rect.top / total) : 0;
    };

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(section);

    let lost = false;
    let lastDrawn = -1;
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      lost = false;
      lastDrawn = -1;
    };
    canvasEl.addEventListener("webglcontextlost", onLost);
    canvasEl.addEventListener("webglcontextrestored", onRestored);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) {
        lastDrawn = -1;
        return;
      }
      if (lastDrawn > 0 && budget.measure(now - lastDrawn)) resize();
      lastDrawn = now;

      const p = progressFromScroll();

      const scale = (1 - 0.24 * range(p, 0, 0.78)).toFixed(3);
      const alpha = (1 - range(p, 0.5, 0.78)).toFixed(3);
      if (copyRef.current && scale + alpha !== lastCopy) {
        lastCopy = scale + alpha;
        copyRef.current.style.transform = `scale(${scale})`;
        copyRef.current.style.opacity = alpha;
      }

      const ambient = now * 0.000035;
      for (let i = 0; i < rings.length; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        rings[i].rotation.y = p * twist[i] + ambient * dir;
      }

      pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 3));
      pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 3));

      const camY = THREE.MathUtils.lerp(topY + 3.4, floorY + 3.1, p);
      camera.position.set(pointer.x * 0.35, camY, pointer.y * 0.35);
      const roll = p * 1.15;
      camera.up.set(Math.sin(roll), 0, -Math.cos(roll));
      camera.lookAt(pointer.x * 0.85, camY - 10, pointer.y * 0.85);

      const onCanvas = Math.abs(hover.x) <= 1 && Math.abs(hover.y) <= 1;
      filmWaves.update(now, hover.x * press.uAspect.value, hover.y, onCanvas);

      if (!lost) renderer.render(scene, camera);

      const fadeValue = (0.62 * range(p, 0.72, 1)).toFixed(3);
      if (fadeRef.current && fadeRef.current.style.opacity !== fadeValue) {
        fadeRef.current.style.opacity = fadeValue;
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      io.disconnect();
      materials.forEach((m) => m.dispose());
      tileTextures.forEach((entry) => entry.texture.dispose());
      geometry.dispose();
      roundedMask.dispose();
      shaftGeometry.dispose();
      shaftMaterial.dispose();
      releaseRenderer(renderer);
      renderer.domElement.remove();
    };
  }, [showTunnel]);

  if (!showTunnel) {
    return (
      <section
        aria-label={label}
        className={`relative border-y border-white/10 bg-deep py-[var(--section-space)] text-white ${className}`}
      >
        <div className="mx-auto w-[var(--container)]">
          <div className="mx-auto flex max-w-[44rem] flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-white/90">
              <Sparkle aria-hidden="true" size={11} className="text-accent" fill="currentColor" />
              <p className="text-[length:var(--text-label)] font-medium leading-none">{label}</p>
            </div>

            <TunnelHeading
              text={title}
              muted={mutedTitle}
              className="mt-5 font-heading text-[length:var(--text-h1)] font-medium leading-[1.05] tracking-[-0.045em]"
            />

            <p className="mt-4 max-w-[38rem] text-balance text-[length:var(--text-body)] leading-[1.6] text-white/72 sm:text-[length:var(--text-body-lg)]">
              {description}
            </p>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-4">
            {STACK_TOOLS.map((tool, i) => (
              <motion.li
                key={tool.id}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: base * 0.7, ease, delay: i * 0.04 }}
                className="relative flex flex-col items-center justify-center gap-3.5 overflow-hidden rounded-[var(--radius-card)] border border-white/12 bg-white/[0.04] px-4 py-7 text-center backdrop-blur-sm transition-colors duration-300 hover:border-white/25"
              >
                <span className="flex size-14 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06]">
                  <ToolLogoSvg id={tool.id} className="size-8" />
                </span>
                <p className="text-[length:var(--text-small)] font-medium leading-tight text-white/90">
                  {tool.name}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label={label}
      className={`relative border-y border-white/10 bg-deep text-white ${className}`}
      style={{ height: `${Math.max(1.8, length) * 100}svh` }}
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        <div ref={canvasHostRef} className="absolute inset-0" />

        {/* Subtle warm gold ambient bloom deep inside the tunnel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--accent)_14%,transparent)_0%,transparent_48%)]"
        />

        {/* Obsidian radial vignette so centered copy stays sharp over the glowing ring halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--deep)_86%,transparent)_0%,color-mix(in_srgb,var(--deep)_60%,transparent)_28%,transparent_58%,color-mix(in_srgb,var(--deep)_72%,transparent)_100%)]"
        />

        {/* Soft edge fades for clean transitions into neighboring alabaster sections */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-deep/90 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-deep to-transparent"
        />

        <div ref={fadeRef} aria-hidden="true" className="pointer-events-none absolute inset-0 bg-deep opacity-0" />

        <div
          ref={copyRef}
          className="pointer-events-none absolute inset-0 mx-auto flex w-[var(--container)] flex-col items-center justify-center text-center will-change-transform"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-white/90 backdrop-blur-md">
            <Sparkle aria-hidden="true" size={11} className="text-accent" fill="currentColor" />
            <p className="text-[length:var(--text-label)] font-medium leading-none">{label}</p>
          </div>

          <TunnelHeading
            text={title}
            muted={mutedTitle}
            className="mt-5 max-w-[16ch] font-heading text-[length:var(--text-h1)] font-medium leading-[1.04] tracking-[-0.045em] [filter:drop-shadow(0_12px_38px_color-mix(in_srgb,var(--deep)_85%,transparent))]"
          />

          <p className="mt-4 max-w-[36rem] text-balance text-[length:var(--text-body)] leading-[1.6] text-white/75 [filter:drop-shadow(0_6px_24px_color-mix(in_srgb,var(--deep)_90%,transparent))] sm:text-[length:var(--text-body-lg)]">
            {description}
          </p>
        </div>

        {/* Accessible list of all connected tool names */}
        <ul className="sr-only">
          {STACK_TOOLS.map((tool) => (
            <li key={tool.id}>{tool.name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
