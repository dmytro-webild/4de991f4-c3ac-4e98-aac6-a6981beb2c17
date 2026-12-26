"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import * as THREE from "three";
import {
  ArrowRight,
  BarChart3,
  CalendarCheck2,
  Code2,
  Database,
  Globe,
  MessageSquareText,
  Monitor,
  PenTool,
  ShoppingBag,
  Sparkle,
  type LucideIcon,
} from "lucide-react";
import { canUseWebGL, createRenderer, releaseRenderer } from "@/components/kit/webgl";
import { frameBudget } from "@/components/kit/frameBudget";
import { BEAD_VERTEX, BeadCloud, StirField } from "@/components/kit/beadCloud";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

export type ParticleShape =
  | "screen"
  | "code"
  | "pen"
  | "bag"
  | "chart"
  | "globe"
  | "chat"
  | "calendar"
  | "database";

export type ParticleBentoItem = {
  title?: string;
  description?: string;
  tags?: string[];
  shape: ParticleShape;
  featured?: boolean;
};

type ParticleBentoProps = {
  items?: ParticleBentoItem[];
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
  still?: boolean;
};

const DEFAULT_ITEMS: ParticleBentoItem[] = [
  {
    title: "Websites & Lead Capture",
    description:
      "Conversion-first websites, focused landing pages, and unified form and ad capture built to turn visitors into active inquiries.",
    tags: ["Web architecture", "Landing pages", "Form & ad capture"],
    shape: "screen",
    featured: true,
  },
  {
    title: "Unified CRM & Handoff",
    description:
      "Every contact, transcript, and pipeline stage synced instantly so your team steps in with full context.",
    tags: ["Instant CRM sync", "Context handoff"],
    shape: "database",
  },
  {
    title: "AI Follow-Up & Qualification",
    description:
      "Brand-matched replies engage leads after hours, confirm scope and urgency, and keep conversations moving.",
    tags: ["After-hours reply", "Lead qualification"],
    shape: "chat",
  },
  {
    title: "Automated Scheduling",
    description:
      "Qualified prospects pick a real opening on your live calendar with automated SMS reminders.",
    tags: ["Live calendar sync", "SMS reminders"],
    shape: "calendar",
  },
  {
    title: "Conversion Reporting",
    description:
      "Clear tracking from first click and paid campaign through booked appointments and show rates.",
    tags: ["Pipeline visibility", "Show-rate tracking"],
    shape: "chart",
  },
];

const FALLBACK_ICONS: Record<ParticleShape, LucideIcon> = {
  screen: Monitor,
  code: Code2,
  pen: PenTool,
  bag: ShoppingBag,
  chart: BarChart3,
  globe: Globe,
  chat: MessageSquareText,
  calendar: CalendarCheck2,
  database: Database,
};

const TINTED_FRAGMENT = `
  uniform vec3 uTint;
  uniform float uOnDark;
  uniform float uForm;
  uniform float uDepthTone;
  uniform float uAlpha;
  uniform float uLightAmbient;
  uniform float uLightEnv;
  uniform float uLightDiffuse;
  uniform float uLightSpec;
  uniform float uLightRim;
  uniform float uDarkAmbient;
  uniform float uDarkEnv;
  uniform float uDarkDiffuse;
  uniform float uDarkSpec;
  uniform float uDarkRim;
  varying float vDepth;
  void main() {
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(c, c);
    if (r2 > 1.0) discard;
    vec3 n = vec3(c.x, -c.y, sqrt(1.0 - r2));
    vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
    float env = smoothstep(-0.3, 0.95, r.y) * 0.7 + exp(-pow((r.y - 0.08) * 7.0, 2.0)) * 0.3;
    vec3 L = normalize(vec3(-0.4, 0.6, 0.75));
    float diffuse = max(dot(n, L), 0.0);
    vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
    float spec = pow(max(dot(n, H), 0.0), 70.0) * 1.1 + pow(max(dot(n, H), 0.0), 12.0) * 0.18;
    float rim = pow(1.0 - n.z, 3.0);
    vec3 lightBase = uTint * (uLightAmbient + env * uLightEnv + diffuse * uLightDiffuse) + vec3(spec) * uLightSpec + rim * uLightRim;
    vec3 darkBase = uTint * (uDarkAmbient + env * uDarkEnv + diffuse * uDarkDiffuse) + vec3(spec) * uDarkSpec + rim * uDarkRim;
    vec3 base = mix(lightBase, darkBase, uOnDark);
    base *= 0.82 + vDepth * uDepthTone;
    gl_FragColor = vec4(base * mix(0.45, 1.0, uForm), mix(0.5, 1.0, uForm) * uAlpha);
  }
`;

const SPANS = ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2"];

const DRAW: Record<ParticleShape, (ctx: CanvasRenderingContext2D) => void> = {
  screen: (ctx) => {
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.roundRect(56, 96, 400, 320, 40);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(56, 168);
    ctx.lineTo(456, 168);
    ctx.stroke();
    [108, 148, 188].forEach((x) => {
      ctx.beginPath();
      ctx.arc(x, 132, 12, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.beginPath();
    ctx.roundRect(104, 212, 150, 160, 18);
    ctx.roundRect(282, 212, 126, 66, 16);
    ctx.roundRect(282, 300, 126, 72, 16);
    ctx.fill();
  },
  database: (ctx) => {
    // Top cap
    ctx.beginPath();
    ctx.ellipse(256, 126, 156, 52, 0, 0, Math.PI * 2);
    ctx.fill();
    // Middle band
    ctx.lineWidth = 34;
    ctx.beginPath();
    ctx.ellipse(256, 232, 156, 52, 0, 0, Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(100, 126);
    ctx.lineTo(100, 232);
    ctx.moveTo(412, 126);
    ctx.lineTo(412, 232);
    ctx.stroke();
    // Bottom band
    ctx.beginPath();
    ctx.ellipse(256, 338, 156, 52, 0, 0, Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(100, 232);
    ctx.lineTo(100, 338);
    ctx.moveTo(412, 232);
    ctx.lineTo(412, 338);
    ctx.stroke();
    // Accent cutout dots representing synced records
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.ellipse(256, 126, 92, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  },
  chat: (ctx) => {
    ctx.beginPath();
    ctx.roundRect(66, 98, 380, 250, 56);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(126, 338);
    ctx.lineTo(96, 424);
    ctx.lineTo(222, 344);
    ctx.closePath();
    ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
    [176, 256, 336].forEach((x) => {
      ctx.beginPath();
      ctx.arc(x, 224, 24, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalCompositeOperation = "source-over";
  },
  calendar: (ctx) => {
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.roundRect(78, 118, 356, 306, 38);
    ctx.stroke();
    // Header divider
    ctx.beginPath();
    ctx.moveTo(78, 202);
    ctx.lineTo(434, 202);
    ctx.stroke();
    // Top binding rings
    ctx.lineWidth = 32;
    ctx.beginPath();
    ctx.moveTo(170, 74);
    ctx.lineTo(170, 146);
    ctx.moveTo(342, 74);
    ctx.lineTo(342, 146);
    ctx.stroke();
    // Check mark inside calendar
    ctx.lineWidth = 34;
    ctx.beginPath();
    ctx.moveTo(182, 314);
    ctx.lineTo(234, 362);
    ctx.lineTo(334, 260);
    ctx.stroke();
  },
  code: (ctx) => {
    ctx.lineWidth = 40;
    ctx.beginPath();
    ctx.moveTo(186, 140);
    ctx.lineTo(82, 256);
    ctx.lineTo(186, 372);
    ctx.moveTo(326, 140);
    ctx.lineTo(430, 256);
    ctx.lineTo(326, 372);
    ctx.moveTo(292, 104);
    ctx.lineTo(220, 408);
    ctx.stroke();
  },
  pen: (ctx) => {
    ctx.beginPath();
    ctx.moveTo(256, 58);
    ctx.lineTo(392, 258);
    ctx.quadraticCurveTo(330, 370, 256, 456);
    ctx.quadraticCurveTo(182, 370, 120, 258);
    ctx.closePath();
    ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(256, 250, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(256, 280);
    ctx.lineTo(256, 460);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
  },
  bag: (ctx) => {
    ctx.beginPath();
    ctx.roundRect(104, 188, 304, 268, 34);
    ctx.fill();
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.arc(256, 196, 84, Math.PI, 0);
    ctx.stroke();
  },
  chart: (ctx) => {
    ctx.beginPath();
    ctx.roundRect(84, 334, 76, 112, 12);
    ctx.roundRect(190, 276, 76, 170, 12);
    ctx.roundRect(296, 206, 76, 240, 12);
    ctx.fill();
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.moveTo(84, 250);
    ctx.lineTo(210, 160);
    ctx.lineTo(290, 206);
    ctx.lineTo(414, 92);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(448, 62);
    ctx.lineTo(446, 152);
    ctx.lineTo(360, 66);
    ctx.closePath();
    ctx.fill();
  },
  globe: (ctx) => {
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.arc(256, 256, 180, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(256, 256, 78, 180, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(76, 256);
    ctx.lineTo(436, 256);
    ctx.moveTo(110, 166);
    ctx.lineTo(402, 166);
    ctx.moveTo(110, 346);
    ctx.lineTo(402, 346);
    ctx.stroke();
  },
};

function makeShapeGeometry(shape: ParticleShape, count: number, width: number) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) {
    const fallback = new THREE.BufferGeometry();
    fallback.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    fallback.setAttribute("aScatter", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    fallback.setAttribute("aRandom", new THREE.BufferAttribute(new Float32Array(count), 1));
    return fallback;
  }
  const paint = () => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#fff";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    DRAW[shape](ctx);
  };
  paint();
  const mask = ctx.getImageData(0, 0, size, size).data;
  ctx.filter = "blur(14px)";
  paint();
  ctx.filter = "none";
  const height = ctx.getImageData(0, 0, size, size).data;

  const filled: number[] = [];
  for (let i = 0; i < size * size; i++) if (mask[i * 4] > 128) filled.push(i);

  const positions = new Float32Array(count * 3);
  const scatter = new Float32Array(count * 3);
  const randoms = new Float32Array(count);
  const scale = width / size;
  for (let i = 0; i < count; i++) {
    const px = filled[Math.floor(Math.random() * filled.length)] ?? 0;
    const x = (px % size) + Math.random() - 0.5;
    const y = Math.floor(px / size) + Math.random() - 0.5;
    const h = height[px * 4] / 255;
    positions[i * 3] = (x - size / 2) * scale;
    positions[i * 3 + 1] = (size / 2 - y) * scale;
    positions[i * 3 + 2] = (Math.random() * 2 - 1) * Math.sqrt(h) * width * 0.08;
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * width * 0.9;
    scatter[i * 3] = Math.cos(a) * r;
    scatter[i * 3 + 1] = Math.sin(a) * r * 0.7;
    scatter[i * 3 + 2] = (Math.random() - 0.5) * width;
    randoms[i] = Math.random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
  geometry.computeBoundingSphere();
  return geometry;
}

const ParticleBento = ({
  items = DEFAULT_ITEMS,
  label = "Connected Pipeline",
  title = "Every service built to work as one pipeline.",
  mutedTitle = "as one pipeline.",
  description = "From the website that captures interest to the CRM, AI follow-up, and live calendar that book the call.",
  primaryButton = { text: "Request My Free Audit", href: "#contact" },
  secondaryButton,
  ariaLabel,
  className = "",
  still = false,
}: ParticleBentoProps) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  const { ease, base } = useKitMotion();
  const [webglReady] = useState(() => canUseWebGL());

  useEffect(() => {
    const host = hostRef.current;
    const grid = gridRef.current;
    if (!host || !grid) return;

    const renderer = createRenderer({ antialias: true, alpha: true });
    if (!renderer) return;

    const budget = frameBudget();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dpr = Math.min(window.devicePixelRatio, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
    renderer.setScissorTest(true);

    const styles = getComputedStyle(host);
    const foregroundToken = styles.getPropertyValue("--foreground").trim();
    const accentToken = styles.getPropertyValue("--accent").trim();

    const lightCardTint = new THREE.Color(0.08, 0.08, 0.075);
    if (foregroundToken) lightCardTint.setStyle(foregroundToken);

    const darkCardTint = new THREE.Color(0.79, 0.635, 0.153);
    if (accentToken) darkCardTint.setStyle(accentToken);

    const isMobile = window.innerWidth < 768;

    const makeShape = (item: ParticleBentoItem, index: number) => {
      const isDark = Boolean(item.featured);
      const shapeW = isDark && index === 0 ? 3.35 : 3.05;
      const particleCount = isMobile
        ? isDark
          ? 3400
          : 2800
        : isDark
          ? 5600
          : items.length > 3
            ? 3800
            : 4800;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
      camera.position.z = 6.5;
      const geometry = makeShapeGeometry(item.shape, particleCount, shapeW);
      const home = (geometry.attributes.position.array as Float32Array).slice();
      const cloud = new BeadCloud(
        home,
        geometry.attributes.aScatter.array as Float32Array,
        geometry.attributes.aRandom.array as Float32Array,
        3,
      );
      const depth = new Float32Array(cloud.count);
      for (let k = 0; k < cloud.count; k++) depth[k] = home[k * 3 + 2];
      geometry.setAttribute("aDepth", new THREE.BufferAttribute(depth, 1));
      const positions = new THREE.BufferAttribute(cloud.pos, 3);
      positions.setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute("position", positions);
      const material = new THREE.ShaderMaterial({
        vertexShader: BEAD_VERTEX,
        fragmentShader: TINTED_FRAGMENT,
        uniforms: {
          uSize: { value: isDark ? 0.042 : 0.038 },
          uScale: { value: 1 },
          uForm: { value: 0 },
          uDepthTone: { value: isDark ? 1.3 : 0.85 },
          uTime: { value: 0 },
          uDrift: { value: reduce ? 0 : 0.01 },
          uAlpha: { value: 1 },
          uTint: { value: isDark ? darkCardTint : lightCardTint },
          uOnDark: { value: isDark ? 1.0 : 0.0 },
          uLightAmbient: { value: 0.48 },
          uLightEnv: { value: 0.35 },
          uLightDiffuse: { value: 0.22 },
          uLightSpec: { value: 0.42 },
          uLightRim: { value: 0.08 },
          uDarkAmbient: { value: 0.28 },
          uDarkEnv: { value: 0.95 },
          uDarkDiffuse: { value: 0.35 },
          uDarkSpec: { value: 1.15 },
          uDarkRim: { value: 0.28 },
        },
        transparent: true,
      });
      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      const group = new THREE.Group();
      group.add(points);
      scene.add(group);
      return {
        scene,
        camera,
        geometry,
        material,
        points,
        group,
        cloud,
        positions,
        field: new StirField(),
        ndc: new THREE.Vector2(9, 9),
        inside: false,
        seenAt: -1,
      };
    };

    const shapes: ReturnType<typeof makeShape>[] = [];
    let buildTimer = 0;
    const build = (i: number) => {
      shapes[i] = makeShape(items[i], i);
      if (i + 1 < items.length) buildTimer = window.setTimeout(() => build(i + 1), 0);
    };
    if (items.length) buildTimer = window.setTimeout(() => build(0), 0);

    const rects: { x: number; y: number; w: number; h: number }[] = [];
    const near: boolean[] = [];
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio, 1.75) * budget.scale();
      renderer.setPixelRatio(dpr);
      renderer.setSize(grid.clientWidth, grid.clientHeight, false);
      const g = grid.getBoundingClientRect();
      slotRefs.current.forEach((slot, i) => {
        if (!slot) return;
        const r = slot.getBoundingClientRect();
        rects[i] = { x: r.left - g.left, y: g.bottom - r.bottom, w: r.width, h: r.height };
      });
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(grid);
    slotRefs.current.forEach((slot) => slot && ro.observe(slot));

    const listeners: Array<() => void> = [];
    slotRefs.current.forEach((slot, i) => {
      const card = slot?.closest("li");
      if (!slot || !card) return;
      const move = (e: PointerEvent) => {
        const shape = shapes[i];
        if (!shape) return;
        const r = slot.getBoundingClientRect();
        shape.ndc.set(
          ((e.clientX - r.left) / r.width) * 2 - 1,
          -((e.clientY - r.top) / r.height) * 2 + 1,
        );
        shape.inside = true;
      };
      const leave = () => {
        const shape = shapes[i];
        if (!shape) return;
        shape.inside = false;
        shape.ndc.set(9, 9);
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      listeners.push(() => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      });
    });

    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), {
      rootMargin: "0px 0px 60% 0px",
    });
    io.observe(grid);
    const slotIo = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const idx = slotRefs.current.indexOf(e.target as HTMLDivElement);
          if (idx >= 0) near[idx] = e.isIntersecting;
        }),
      { rootMargin: "0px 0px 60% 0px" },
    );
    slotRefs.current.forEach((slot) => slot && slotIo.observe(slot));

    let lost = false;
    let lastDrawn = -1;
    const canvasEl = renderer.domElement;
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

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || lost || document.hidden) {
        lastDrawn = -1;
        return;
      }
      if (lastDrawn > 0 && budget.measure(now - lastDrawn)) resize();
      lastDrawn = now;

      shapes.forEach((shape, i) => {
        const r = rects[i];
        if (!r || !near[i] || r.w === 0 || r.h === 0) return;

        if (shape.seenAt < 0) shape.seenAt = now;
        const u = shape.material.uniforms;
        const form = reduce ? 1 : Math.min(1, (now - shape.seenAt) / 700);
        u.uForm.value = form;

        shape.camera.aspect = r.w / r.h;
        shape.camera.position.z = Math.max(6.5, 6.5 / Math.min(1, shape.camera.aspect * 1.1));
        shape.camera.updateProjectionMatrix();
        shape.camera.updateMatrixWorld();
        u.uScale.value = (r.h * dpr) / (2 * Math.tan(THREE.MathUtils.degToRad(shape.camera.fov / 2)));

        if (!reduce && !still) {
          shape.group.rotation.set(
            Math.sin(now / 2300 + i) * 0.08,
            Math.sin(now / 2900 + i * 1.7) * 0.22,
            0,
          );
        }
        shape.group.updateMatrixWorld(true);

        shape.field.update(
          dt,
          shape.inside && form > 0.6
            ? { u: (shape.ndc.x + 1) / 2, v: (shape.ndc.y + 1) / 2 }
            : null,
          shape.camera.aspect,
        );
        const viewH =
          2 * shape.camera.position.z * Math.tan(THREE.MathUtils.degToRad(shape.camera.fov / 2));
        u.uTime.value = still ? 0 : now / 1000;
        if (
          shape.cloud.step(
            dt,
            now,
            shape.field,
            shape.points,
            shape.camera,
            { x: viewH * shape.camera.aspect, y: viewH },
            form,
          )
        ) {
          shape.positions.needsUpdate = true;
        }

        renderer.setViewport(r.x, r.y, r.w, r.h);
        renderer.setScissor(r.x, r.y, r.w, r.h);
        renderer.render(shape.scene, shape.camera);
      });
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(buildTimer);
      listeners.forEach((off) => off());
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      io.disconnect();
      slotIo.disconnect();
      shapes.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      });
      releaseRenderer(renderer);
      renderer.domElement.remove();
    };
  }, [items, still]);

  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  const hasHeader = Boolean(label || title || description || primaryButton || secondaryButton);
  const row = items.length % 3 === 0;

  return (
    <section
      aria-label={ariaLabel || title || label || "Connected pipeline services"}
      className={`relative border-t border-border/70 bg-background py-[var(--section-space)] text-foreground ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        {hasHeader && (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-12">
            <div className="min-w-0">
              {label && (
                <motion.div
                  {...rise(0)}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-foreground/85"
                >
                  <Sparkle aria-hidden="true" size={11} className="text-accent" fill="currentColor" />
                  <p className="text-[length:var(--text-label)] font-medium leading-none">{label}</p>
                </motion.div>
              )}
              {title && (
                <MutedAccentTitle
                  as="h2"
                  text={title}
                  muted={mutedTitle}
                  className="mt-6 max-w-[18ch] text-[length:var(--text-h1)] font-medium leading-[1.04] tracking-[-0.045em]"
                />
              )}
            </div>

            {(description || primaryButton || secondaryButton) && (
              <div className="flex min-w-0 flex-col items-start lg:items-end">
                {description && (
                  <motion.p
                    {...rise(0.1)}
                    className="text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground lg:text-right"
                  >
                    {description}
                  </motion.p>
                )}
                {(primaryButton || secondaryButton) && (
                  <motion.div {...rise(0.16)} className="mt-6 flex flex-wrap gap-3">
                    {primaryButton && (
                      <a href={primaryButton.href} className="btn-primary group">
                        <span>{primaryButton.text}</span>
                        <ArrowRight
                          aria-hidden="true"
                          size={14}
                          className="transition-transform duration-300 group-hover:translate-x-0.5"
                        />
                      </a>
                    )}
                    {secondaryButton && (
                      <a href={secondaryButton.href} className="btn-secondary">
                        <span>{secondaryButton.text}</span>
                      </a>
                    )}
                  </motion.div>
                )}
              </div>
            )}
          </div>
        )}

        <div ref={gridRef} className="relative mt-[clamp(2.25rem,4.5vw,3.75rem)]">
          <div ref={hostRef} className="pointer-events-none absolute inset-0 z-10" />

          <ul className="grid grid-cols-1 gap-[var(--gap)] md:grid-cols-6">
            {items.map((item, i) => {
              const isDark = Boolean(item.featured);
              const FallbackIcon = FALLBACK_ICONS[item.shape];
              const spanClass = row ? "md:col-span-2" : SPANS[i % SPANS.length];
              const slotClass = row
                ? "aspect-[16/10]"
                : i === 0
                  ? "aspect-[16/9] md:aspect-[2.5/1]"
                  : i === 1
                    ? "aspect-[16/10] md:aspect-auto md:min-h-[14rem] md:flex-1"
                    : "aspect-[16/10]";

              return (
                <motion.li
                  key={item.title ?? item.shape}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: base * 0.85, ease, delay: (i % 3) * 0.06 }}
                  className={`group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] transition-colors duration-300 ${
                    isDark
                      ? "bg-deep text-white shadow-[0_32px_90px_-28px_rgba(13,13,12,0.42)] ring-1 ring-accent/45"
                      : "card hover:border-foreground/20"
                  } ${spanClass}`}
                >
                  {isDark && (
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-accent/20 blur-[90px]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-accent/10 blur-[80px]"
                      />
                    </>
                  )}

                  <div
                    ref={(el) => {
                      slotRefs.current[i] = el;
                    }}
                    className={`relative w-full ${slotClass}`}
                  >
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] ${
                        isDark
                          ? "bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_22%,transparent)_1px,transparent_1.5px)]"
                          : "bg-[radial-gradient(circle,color-mix(in_srgb,var(--foreground)_9%,transparent)_1px,transparent_1.5px)]"
                      }`}
                    />
                    {!webglReady && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <FallbackIcon
                          aria-hidden="true"
                          size={isDark ? 72 : 52}
                          strokeWidth={1.25}
                          className={isDark ? "text-accent/80" : "text-foreground/35"}
                        />
                      </div>
                    )}
                  </div>

                  {(item.title || item.description || (item.tags && item.tags.length > 0)) && (
                    <div
                      className={`relative flex flex-col gap-3 px-6 pb-6 pt-2 sm:px-7 sm:pb-7 ${
                        i === 1 ? "mt-auto" : "flex-1"
                      }`}
                    >
                      {item.title && (
                        <h3
                          className={`font-heading font-medium leading-[1.18] tracking-[-0.025em] ${
                            isDark
                              ? "text-[length:var(--text-h2)] text-white"
                              : "text-[length:var(--text-h3)] text-foreground"
                          }`}
                        >
                          {item.title}
                        </h3>
                      )}

                      {item.description && (
                        <p
                          className={`text-[length:var(--text-small)] leading-[1.58] ${
                            isDark
                              ? "max-w-[38rem] text-white/75"
                              : "text-muted-foreground"
                          }`}
                        >
                          {item.description}
                        </p>
                      )}

                      {item.tags && item.tags.length > 0 && (
                        <div className="mt-auto flex flex-wrap gap-2 pt-3">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`rounded-full px-3 py-1 text-[length:var(--text-label)] leading-none ${
                                isDark
                                  ? "border border-accent/35 bg-accent/12 text-accent"
                                  : "border border-border bg-background text-foreground/75"
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ParticleBento;
