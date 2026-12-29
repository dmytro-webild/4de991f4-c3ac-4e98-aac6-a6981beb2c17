"use client";

import { useEffect, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ChevronDown } from "lucide-react";
import { localModelSrc } from "@/components/kit/localModelSrc";
import { useWebildHold } from "@/components/kit/webildReady";
import { createRenderer, releaseRenderer } from "@/components/kit/webgl";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const LAPTOP_SCREEN_WIDTH = 1244;
export const LAPTOP_SCREEN_HEIGHT = 800;

type BaseLaptopProps = {
  title?: string;
  headerContent?: ReactNode;
  imageAlt?: string;
  className?: string;
};

type MediaLaptopProps =
  | { imageSrc: string; videoSrc?: never; screenContent?: never; renderScreenCanvas?: never }
  | { videoSrc: string; imageSrc?: never; screenContent?: never; renderScreenCanvas?: never }
  | {
      screenContent: ReactNode;
      renderScreenCanvas?: (ctx: CanvasRenderingContext2D, width: number, height: number, onReady?: () => void) => (() => void) | void;
      imageSrc?: never;
      videoSrc?: never;
    };

export type LaptopScrollProps = BaseLaptopProps & MediaLaptopProps;

const MODEL = "https://storage.googleapis.com/webild/default/models/laptop-macbook/model.3f5c76cc8d91.glb";
const HINGE = new THREE.Vector3(0, -0.3085, -0.2155);
const DISPLAY = { x: 0, y: 0.0274, z: -0.3525, width: 0.969, height: 0.6232, lean: 0.3485 };
const FIRST_LID_NODE = 99;
const HIDDEN_NODES = ["Object_107", "Object_109", "Object_113", "Object_115", "Object_123"];
const LOGO_NODE = "Object_125";
const KEYS_NODE = "Object_84";
const KEY_PLATE_NODE = "Object_34";
const VIEW_TILT = 0.49;
const OPEN_ANGLE = DISPLAY.lean - VIEW_TILT;
const CLOSED_ANGLE = Math.PI / 2 + DISPLAY.lean;
const DISTANCE = 3.4;
const OPEN_AT = 0.72;
const CROSSFADE_END = 0.9;
const DAMPING = 12;
const SETTLE_EPSILON = 0.00025;
const DRAW_EPSILON = 0.0001;
const SCREEN_RATIO = DISPLAY.width / DISPLAY.height;
const CORNER = 0.012;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

const roundedScreen = () => {
  const w = DISPLAY.width / 2;
  const h = DISPLAY.height / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-w + CORNER, -h);
  shape.lineTo(w - CORNER, -h);
  shape.quadraticCurveTo(w, -h, w, -h + CORNER);
  shape.lineTo(w, h - CORNER);
  shape.quadraticCurveTo(w, h, w - CORNER, h);
  shape.lineTo(-w + CORNER, h);
  shape.quadraticCurveTo(-w, h, -w, h - CORNER);
  shape.lineTo(-w, -h + CORNER);
  shape.quadraticCurveTo(-w, -h, -w + CORNER, -h);
  const geometry = new THREE.ShapeGeometry(shape, 8);
  const uv = geometry.attributes.uv;
  const position = geometry.attributes.position;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, position.getX(i) / DISPLAY.width + 0.5, position.getY(i) / DISPLAY.height + 0.5);
  }
  return geometry;
};

const studioLight = (renderer: THREE.WebGLRenderer) => {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0.46, 0.47, 0.49);
  const panel = new THREE.PlaneGeometry(1, 1);
  const materials: THREE.MeshBasicMaterial[] = [];
  const add = (light: number, position: [number, number, number], width: number, height: number) => {
    const material = new THREE.MeshBasicMaterial({
      color: new THREE.Color(light, light, light * 1.02),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(panel, material);
    mesh.position.set(...position);
    mesh.scale.set(width, height, 1);
    mesh.lookAt(0, 0, 0);
    materials.push(material);
    studio.add(mesh);
  };
  add(2.9, [-3, 5.4, -3.4], 3.4, 4.4);
  add(0.75, [2.2, 5.8, -3.8], 4, 4);
  add(3, [-6, 2, 2], 2, 6);
  add(2.4, [6, 2, 2], 2, 6);
  add(1.8, [0, 4.4, 6], 9, 1.6);
  add(0.28, [0, 0.4, 8], 12, 2);
  add(0.12, [0, -6, 0], 14, 8);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(studio, 0.03);
  pmrem.dispose();
  panel.dispose();
  materials.forEach((material) => material.dispose());
  return target;
};

const softShadow = () => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.shadowOffsetX = 512;
    ctx.shadowColor = "rgba(13,13,12,0.26)";
    ctx.shadowBlur = 40;
    ctx.fillRect(52 - 512, 60, 152, 140);
    ctx.shadowColor = "rgba(13,13,12,0.58)";
    ctx.shadowBlur = 14;
    ctx.fillRect(46 - 512, 48, 164, 160);
  }
  return new THREE.CanvasTexture(canvas);
};

const LaptopScroll = ({
  title = "",
  headerContent,
  imageSrc,
  videoSrc,
  screenContent,
  renderScreenCanvas,
  imageAlt = "",
  className,
}: LaptopScrollProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const virtualScreenRef = useRef<HTMLDivElement>(null);
  const ready = useWebildHold(canvasRef);

  const isCustomScreen = screenContent !== undefined;
  const hasRichHeader = headerContent !== undefined;

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const heading = headingRef.current;
    const cue = cueRef.current;
    const canvas = canvasRef.current;
    const screen = screenRef.current;
    if (!section || !stage || !heading || !canvas || !screen) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const firstChild = screen.firstElementChild;
    const media = !isCustomScreen && (firstChild instanceof HTMLImageElement || firstChild instanceof HTMLVideoElement) ? firstChild : null;
    const video = media instanceof HTMLVideoElement ? media : null;
    if (reduce) video?.pause();

    let renderer: THREE.WebGLRenderer | null = createRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    if (!renderer) ready();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 12);
    const world = new THREE.Group();
    const body = new THREE.Group();
    const lid = new THREE.Group();
    world.rotation.x = VIEW_TILT;
    body.position.copy(HINGE).negate();
    world.add(body, lid);
    scene.add(world);
    camera.position.z = DISTANCE;

    let canvasCleanup: (() => void) | void;
    let screenCanvas: HTMLCanvasElement | null = null;
    let texture: THREE.Texture | null = null;

    if (isCustomScreen && renderScreenCanvas) {
      screenCanvas = document.createElement("canvas");
      screenCanvas.width = LAPTOP_SCREEN_WIDTH;
      screenCanvas.height = LAPTOP_SCREEN_HEIGHT;
      texture = new THREE.CanvasTexture(screenCanvas);
      texture.colorSpace = THREE.SRGBColorSpace;
    } else if (video) {
      texture = new THREE.VideoTexture(video);
      texture.colorSpace = THREE.SRGBColorSpace;
    } else if (media instanceof HTMLImageElement) {
      texture = new THREE.Texture(media);
      texture.colorSpace = THREE.SRGBColorSpace;
    }

    const displayMaterial = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
    const display = new THREE.Mesh(roundedScreen(), displayMaterial);
    display.position.set(DISPLAY.x, DISPLAY.y, DISPLAY.z).sub(HINGE);
    display.rotation.x = -DISPLAY.lean;
    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(0.978, 0.64),
      new THREE.MeshBasicMaterial({ color: 0x000000 }),
    );
    glass.position.copy(display.position);
    glass.rotation.copy(display.rotation);
    glass.translateZ(0.002);
    display.translateZ(0.0035);
    lid.add(glass, display);

    const shadowTexture = softShadow();
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.58, 1.14),
      new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, -0.338, 0.14);
    const keyBed = new THREE.Mesh(
      new THREE.PlaneGeometry(0.78, 0.318),
      new THREE.MeshBasicMaterial({ color: 0x000000 }),
    );
    keyBed.rotation.x = -Math.PI / 2;
    keyBed.position.set(0, -0.2983, 0.0075);
    body.add(shadow, keyBed);

    let environment: THREE.WebGLRenderTarget | null = null;
    let loaded = false;
    let dead = false;
    let inView = true;
    let travel = 1;
    let closedOffsetY = 0;
    let closedScale = 1;
    let currentProgress = reduce ? 1 : 0;
    let targetProgress = reduce ? 1 : 0;
    let rafId = 0;
    let lastTick = 0;
    let drawn = -1;
    let videoFrame = 0;

    let lastHeadingOpacity = -1;
    let lastHeadingPointer = "";
    let lastCueOpacity = -1;
    let lastCanvasOpacity = "";
    let lastScreenOpacity = -1;
    let lastScreenPointer = "";

    const readProgress = () =>
      reduce ? 1 : clamp01(-section.getBoundingClientRect().top / travel);

    const draw = (opened: number) => {
      if (!renderer || !loaded) return;
      drawn = opened;
      lid.rotation.x = mix(CLOSED_ANGLE, OPEN_ANGLE, opened);
      world.position.y = mix(closedOffsetY, 0, opened);
      world.scale.setScalar(mix(closedScale, 1, opened));
      displayMaterial.color.setScalar(smoother(range(opened, 0.16, 0.84)));
      renderer.render(scene, camera);
    };

    const shouldWriteOpacity = (next: number, prev: number) =>
      next !== prev && (next === 0 || next === 1 || Math.abs(next - prev) > 0.0005);

    const applyFrame = (progress: number) => {
      const opened = reduce ? 1 : smoother(range(progress, 0, OPEN_AT));
      const faded = reduce ? 0 : smoother(range(progress, 0.04, 0.34));
      const cueFade = reduce ? 1 : smoother(range(progress, 0, 0.12));

      const headingOpacity = 1 - faded;
      if (shouldWriteOpacity(headingOpacity, lastHeadingOpacity)) {
        lastHeadingOpacity = headingOpacity;
        heading.style.opacity = headingOpacity.toFixed(4);
        heading.style.transform = `translate3d(0, ${(-faded * 3.5).toFixed(3)}rem, 0)`;
      }
      const headingPointer = faded > 0.6 ? "none" : "auto";
      if (headingPointer !== lastHeadingPointer) {
        lastHeadingPointer = headingPointer;
        heading.style.pointerEvents = headingPointer;
      }

      if (cue) {
        const cueOpacity = 1 - cueFade;
        if (shouldWriteOpacity(cueOpacity, lastCueOpacity)) {
          lastCueOpacity = cueOpacity;
          cue.style.opacity = cueOpacity.toFixed(4);
          cue.style.transform = `translate3d(0, ${(cueFade * 0.75).toFixed(3)}rem, 0)`;
        }
      }

      const canvasOpacity = loaded ? "1" : "0";
      if (canvasOpacity !== lastCanvasOpacity) {
        lastCanvasOpacity = canvasOpacity;
        canvas.style.opacity = canvasOpacity;
      }

      if (loaded && Math.abs(opened - drawn) > DRAW_EPSILON) {
        draw(opened);
      }

      if (video && !reduce) {
        const open = opened > 0.6;
        if (open && video.paused) {
          video.currentTime = 0;
          void video.play().catch(() => {});
        } else if (!open && !video.paused) {
          video.pause();
          video.currentTime = 0;
        }
      }

      const settled = loaded ? smoother(range(progress, OPEN_AT, CROSSFADE_END)) : 0;
      const screenOpacity = renderer ? settled : opened;
      if (shouldWriteOpacity(screenOpacity, lastScreenOpacity)) {
        lastScreenOpacity = screenOpacity;
        screen.style.opacity = screenOpacity.toFixed(4);
      }
      const screenPointer = screenOpacity > 0.85 ? "auto" : "none";
      if (screenPointer !== lastScreenPointer) {
        lastScreenPointer = screenPointer;
        screen.style.pointerEvents = screenPointer;
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTick = 0;
    };

    const tick = (now: number) => {
      rafId = 0;
      if (dead || !inView) {
        lastTick = 0;
        return;
      }

      targetProgress = readProgress();
      const dt = lastTick ? Math.min(0.05, Math.max(0.001, (now - lastTick) / 1000)) : 1 / 60;
      lastTick = now;

      if (reduce) {
        currentProgress = 1;
      } else {
        const diff = targetProgress - currentProgress;
        if (Math.abs(diff) <= SETTLE_EPSILON) {
          currentProgress = targetProgress;
        } else {
          currentProgress += diff * (1 - Math.exp(-DAMPING * dt));
        }
      }

      applyFrame(currentProgress);

      if (!reduce && Math.abs(targetProgress - currentProgress) > SETTLE_EPSILON) {
        rafId = requestAnimationFrame(tick);
      } else {
        lastTick = 0;
      }
    };

    const schedule = (snap = false) => {
      if (dead) return;
      targetProgress = readProgress();
      if (snap || reduce) {
        currentProgress = targetProgress;
        stopLoop();
        applyFrame(currentProgress);
        return;
      }
      if (!inView || rafId) return;
      rafId = requestAnimationFrame(tick);
    };

    const CLOSED_BACK = 0.04;
    const CLOSED_FRONT = 0.41;
    const CLOSED_SPAN = CLOSED_BACK + CLOSED_FRONT;
    const OPEN_TOP = 0.68;
    const OPEN_BOTTOM = 0.41;
    const OPEN_SPAN = OPEN_TOP + OPEN_BOTTOM;

    let lastStageW = 0;
    let lastStageH = 0;
    let lastHeadingH = 0;

    const measure = () => {
      const stageWidth = stage.clientWidth;
      const stageHeight = stage.clientHeight;
      const portrait = stageWidth < stageHeight;
      lastStageW = stageWidth;
      lastStageH = stageHeight;
      lastHeadingH = heading.offsetHeight;
      travel = Math.max(1, section.offsetHeight - stage.offsetHeight);

      let laptop = portrait
        ? Math.min(stageWidth * 0.78, stageHeight * (reduce ? 0.38 : 0.44))
        : Math.min(
            stageWidth * (hasRichHeader ? 0.56 : 0.5),
            stageHeight * (reduce ? 0.52 : hasRichHeader ? 0.72 : 0.76),
          );
      let hinge = stageHeight * (reduce ? 0.78 : portrait ? 0.67 : hasRichHeader ? 0.67 : 0.62);

      if (hasRichHeader) {
        const copyBottom = heading.offsetTop + heading.offsetHeight;
        const minGap = Math.min(112, Math.max(56, stageHeight * 0.095));
        const bottomPad = Math.max(40, stageHeight * 0.05);
        const slotTop = copyBottom + minGap;
        const slotBottom = stageHeight - bottomPad;
        const slotHeight = Math.max(96, slotBottom - slotTop);

        if (reduce) {
          laptop = Math.min(laptop, slotHeight / OPEN_SPAN);
          const openSpan = OPEN_SPAN * laptop;
          const topY = slotTop + Math.max(0, (slotHeight - openSpan) * 0.5);
          hinge = topY + OPEN_TOP * laptop;
          closedOffsetY = 0;
          closedScale = 1;
        } else {
          const maxClosedScale = portrait ? 0.9 : 0.85;
          const minClosedScale = 0.56;
          const closedLaptop = Math.min(
            laptop * maxClosedScale,
            Math.max(laptop * minClosedScale, slotHeight / CLOSED_SPAN),
          );
          const closedSpan = CLOSED_SPAN * closedLaptop;
          const slack = Math.max(0, slotHeight - closedSpan);
          const bias = portrait ? 0.55 : 0.78;
          const idealBack = slotTop + slack * bias;
          const maxBack = slotBottom - closedSpan;
          const backY = Math.max(slotTop, Math.min(idealBack, maxBack));
          const closedHinge = Math.max(hinge, backY + CLOSED_BACK * closedLaptop);

          closedScale = closedLaptop / laptop;
          closedOffsetY = -(closedHinge - hinge) / laptop;
        }
      } else {
        closedOffsetY = 0;
        closedScale = 1;
      }

      camera.aspect = stageWidth / stageHeight;
      camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(stageHeight / laptop / (2 * DISTANCE)));
      camera.setViewOffset(stageWidth, stageHeight, 0, stageHeight / 2 - hinge, stageWidth, stageHeight);
      camera.updateMatrixWorld();
      world.position.y = 0;
      world.scale.setScalar(1);
      lid.rotation.x = OPEN_ANGLE;
      world.updateMatrixWorld(true);
      const corner = (x: number, y: number) =>
        display.localToWorld(new THREE.Vector3((x * DISPLAY.width) / 2, (y * DISPLAY.height) / 2, 0)).project(camera);
      const a = corner(-1, 1);
      const b = corner(1, -1);
      const width = ((b.x - a.x) / 2) * stageWidth;
      const height = ((a.y - b.y) / 2) * stageHeight;
      screen.style.left = `${((a.x + 1) / 2) * stageWidth}px`;
      screen.style.top = `${((1 - a.y) / 2) * stageHeight}px`;
      screen.style.width = `${width}px`;
      screen.style.height = `${height}px`;
      screen.style.borderRadius = `${(CORNER / DISPLAY.width) * width}px`;

      if (virtualScreenRef.current) {
        const scale = width / LAPTOP_SCREEN_WIDTH;
        virtualScreenRef.current.style.transform = `scale(${scale.toFixed(5)})`;
      }

      renderer?.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer?.setSize(stageWidth, stageHeight, false);
      drawn = -1;
      schedule(true);
    };

    const showMedia = () => {
      if (!media || !texture) return;
      const width = video ? video.videoWidth : (media as HTMLImageElement).naturalWidth;
      const height = video ? video.videoHeight : (media as HTMLImageElement).naturalHeight;
      if (!width || !height || dead) return;
      const ratio = width / height;
      if (ratio < SCREEN_RATIO) texture.repeat.set(1, ratio / SCREEN_RATIO);
      else texture.repeat.set(SCREEN_RATIO / ratio, 1);
      texture.offset.set((1 - texture.repeat.x) / 2, (1 - texture.repeat.y) / 2);
      if (renderer) texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      texture.needsUpdate = true;
      displayMaterial.map = texture;
      displayMaterial.needsUpdate = true;
      drawn = -1;
      schedule(true);
    };

    const paintCanvasTexture = () => {
      if (!screenCanvas || !renderScreenCanvas || !texture || dead) return;
      const ctx = screenCanvas.getContext("2d");
      if (!ctx) return;
      const commit = () => {
        if (dead || !texture) return;
        if (renderer) texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        texture.needsUpdate = true;
        displayMaterial.map = texture;
        displayMaterial.needsUpdate = true;
        drawn = -1;
        schedule(false);
        if (!rafId && inView) applyFrame(currentProgress);
      };
      canvasCleanup = renderScreenCanvas(ctx, LAPTOP_SCREEN_WIDTH, LAPTOP_SCREEN_HEIGHT, commit);
      commit();
    };

    const mediaEvent = video ? "loadeddata" : "load";
    if (media) {
      media.addEventListener(mediaEvent, showMedia);
      if (video ? video.readyState >= 2 : (media as HTMLImageElement).complete) showMedia();
    } else if (isCustomScreen && renderScreenCanvas) {
      paintCanvasTexture();
      void document.fonts?.ready?.then(() => {
        if (!dead) paintCanvasTexture();
      });
    }

    const playFrame = () => {
      const opened = drawn;
      if (inView && opened > 0.2 && lastScreenOpacity < 1) draw(opened);
      videoFrame = video?.requestVideoFrameCallback?.(playFrame) ?? 0;
    };
    if (video && !reduce) videoFrame = video.requestVideoFrameCallback?.(playFrame) ?? 0;

    if (renderer) {
      renderer.toneMapping = THREE.NeutralToneMapping;
      renderer.toneMappingExposure = 1;
      environment = studioLight(renderer);
      scene.environment = environment.texture;
      new GLTFLoader()
        .setMeshoptDecoder(MeshoptDecoder)
        .loadAsync(localModelSrc(MODEL))
        .then(async ({ scene: model }) => {
          if (dead || !renderer) return;
          const meshes: THREE.Mesh[] = [];
          model.traverse((node) => {
            if (node instanceof THREE.Mesh) meshes.push(node);
          });
          const lidParts = new THREE.Group();
          lidParts.position.copy(HINGE).negate();
          lid.add(lidParts);
          body.add(model);
          meshes.forEach((mesh) => {
            const material = mesh.material as THREE.MeshStandardMaterial;
            if (HIDDEN_NODES.includes(mesh.name) || (material.transparent && material.opacity === 0)) {
              mesh.visible = false;
            }
            if (mesh.name === LOGO_NODE) {
              mesh.material = new THREE.MeshStandardMaterial({ color: 0x8d9095, metalness: 1, roughness: 0.12 });
              mesh.quaternion.premultiply(
                new THREE.Quaternion().setFromAxisAngle(
                  new THREE.Vector3(0, Math.sin(DISPLAY.lean), Math.cos(DISPLAY.lean)),
                  Math.PI,
                ),
              );
            }
            if (mesh.name === KEYS_NODE) {
              mesh.material = new THREE.MeshPhysicalMaterial({ color: 0x474747, roughness: 1, specularIntensity: 0 });
            }
            if (mesh.name === KEY_PLATE_NODE) {
              mesh.material = new THREE.MeshPhysicalMaterial({ color: 0x050506, roughness: 1, specularIntensity: 0 });
            }
            if (Number(mesh.name.split("_")[1]) >= FIRST_LID_NODE) lidParts.add(mesh);
          });
          await renderer.compileAsync(scene, camera);
          if (dead) return;
          loaded = true;
          drawn = -1;
          schedule(true);
          ready();
        })
        .catch((error) => {
          if (dead) return;
          console.warn("LaptopScroll: model failed to load", error);
          releaseRenderer(renderer);
          renderer = null;
          schedule(true);
          ready();
        });
    }

    const onScroll = () => schedule(false);

    measure();
    const resize = new ResizeObserver(() => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const hh = heading.offsetHeight;
      if (w === lastStageW && h === lastStageH && Math.abs(hh - lastHeadingH) <= 2) return;
      measure();
    });
    resize.observe(stage);
    resize.observe(heading);
    const view = new IntersectionObserver(([entry]) => {
      const next = entry.isIntersecting;
      if (next === inView) return;
      inView = next;
      if (inView) {
        schedule(false);
      } else {
        targetProgress = readProgress();
        currentProgress = targetProgress;
        stopLoop();
        applyFrame(currentProgress);
      }
    });
    view.observe(section);
    if (!reduce) window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      dead = true;
      stopLoop();
      canvasCleanup?.();
      resize.disconnect();
      view.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (media) media.removeEventListener(mediaEvent, showMedia);
      if (videoFrame) video?.cancelVideoFrameCallback?.(videoFrame);
      scene.traverse((node) => {
        if (!(node instanceof THREE.Mesh)) return;
        node.geometry.dispose();
        const material = node.material as THREE.Material;
        Object.values(material).forEach((value) => value instanceof THREE.Texture && value.dispose());
        material.dispose();
      });
      texture?.dispose();
      environment?.dispose();
      releaseRenderer(renderer);
    };
  }, [imageSrc, videoSrc, isCustomScreen, hasRichHeader, renderScreenCanvas, ready]);

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className={cn(
        "relative h-[195svh] w-full bg-background md:h-[215svh] motion-reduce:h-svh",
        className,
      )}
    >
      <div ref={stageRef} className="sticky top-0 h-svh w-full overflow-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-14svh] mx-auto h-[58svh] w-[min(92vw,72rem)] rounded-full bg-accent/[0.07] blur-[110px]"
        />

        <div
          ref={headingRef}
          className={cn(
            "absolute inset-x-0 z-10 mx-auto w-[var(--container)] text-center will-change-[transform,opacity]",
            headerContent
              ? "top-[clamp(4.5rem,7.2svh,5.5rem)] lg:top-[clamp(5.15rem,8svh,6rem)] motion-reduce:top-[4.5rem] lg:motion-reduce:top-[5.15rem]"
              : "top-[22svh] md:top-[16svh] motion-reduce:top-[7svh]",
          )}
        >
          {headerContent ?? (
            <h2 className="mx-auto max-w-[16ch] text-balance text-[length:var(--text-display)] font-medium leading-[1.02] tracking-[-0.045em] text-foreground">
              {title}
            </h2>
          )}
        </div>

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full opacity-0 transition-opacity duration-500 will-change-[opacity]"
        />

        <div
          ref={screenRef}
          className="pointer-events-none absolute z-30 overflow-hidden bg-background opacity-0 will-change-[opacity]"
        >
          {isCustomScreen ? (
            <div
              ref={virtualScreenRef}
              style={{
                width: `${LAPTOP_SCREEN_WIDTH}px`,
                height: `${LAPTOP_SCREEN_HEIGHT}px`,
                transformOrigin: "top left",
              }}
              className="relative overflow-hidden bg-background text-foreground"
            >
              {screenContent}
            </div>
          ) : videoSrc ? (
            <video
              src={videoSrc}
              crossOrigin="anonymous"
              aria-label={imageAlt || title}
              muted
              loop
              playsInline
              preload="auto"
              className="h-full w-full object-cover"
            />
          ) : (
            <img
              src={imageSrc}
              crossOrigin="anonymous"
              alt={imageAlt}
              draggable={false}
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div
          ref={cueRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex justify-center will-change-[transform,opacity] motion-reduce:hidden"
        >
          <div className="flex flex-col items-center gap-1 text-muted-foreground/75">
            <span className="h-5 w-px bg-gradient-to-b from-transparent to-foreground/35" />
            <ChevronDown size={16} strokeWidth={1.75} className="animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LaptopScroll;
