"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useFullBleed } from "@/components/kit/useFullBleed";
import Media from "@/components/kit/Media";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type SpatialCardItem = {
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
  imageClassName?: string;
};

export type SpatialCardSliderProps = {
  items: SpatialCardItem[];
  curve?: number;
  autoplay?: number;
  prevLabel?: string;
  nextLabel?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE = CustomEase.create("spatial-card-slider", "M0,0 C0.25,0.1 0,1 1,1");
const MIN_CARDS = 7;

const wrap = (value: number, size: number) => ((value % size) + size) % size;

const SpatialCardSlider = ({
  items,
  curve = 28,
  autoplay = 0,
  prevLabel = "Prev",
  nextLabel = "Next",
  ariaLabel = "Carousel",
  className,
}: SpatialCardSliderProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goRef = useRef<(delta: number) => void>(() => {});
  const goToRef = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const total = items.length;
  const count = total ? total * Math.ceil(MIN_CARDS / total) : 0;
  const cards = Array.from({ length: count }, (_, i) => items[i % total]);

  useEffect(() => {
    const stage = stageRef.current;
    const els = cardRefs.current.slice(0, count).filter((el): el is HTMLDivElement => !!el);
    if (!stage || !els.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { pos: 0 };
    let width = 0;
    let radius = 0;
    let step = 0;
    let shown = -1;
    let visible = false;
    const drag = { on: false, x: 0, start: 0, lx: 0, lt: 0, v: 0, moved: false };

    const measure = () => {
      width = els[0].offsetWidth;
      const gap = width * 0.08;
      step = ((window.matchMedia("(max-width: 767px)").matches ? curve * 1.5 : curve) * Math.PI) / 180;
      radius = (width + gap) / (2 * Math.sin(step / 2));
    };

    const render = () => {
      els.forEach((el, i) => {
        let offset = wrap(i - state.pos, count);
        if (offset > count / 2) offset -= count;
        const angle = offset * step;
        const fade = Math.min(Math.max(3 - Math.abs(offset), 0), 1);
        el.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(2)}px, 0, ${((1 - Math.cos(angle)) * radius).toFixed(2)}px) rotateY(${((-angle * 180) / Math.PI).toFixed(3)}deg)`;
        el.style.opacity = fade.toFixed(3);
        el.style.visibility = fade > 0 ? "visible" : "hidden";
        el.style.zIndex = String(100 - Math.round(Math.abs(offset) * 10));
      });
      const now = wrap(Math.round(state.pos), total);
      if (now !== shown) {
        shown = now;
        setActive(now);
      }
    };

    let target = 0;
    const tweenTo = (next: number, duration: number) => {
      target = next;
      gsap.killTweensOf(state);
      gsap.to(state, { pos: next, duration: reduce ? 0 : duration, ease: EASE, onUpdate: render });
    };

    goRef.current = (delta) => tweenTo((drag.on ? Math.round(state.pos) : target) + delta, 1);
    goToRef.current = (index) => {
      const base = drag.on ? Math.round(state.pos) : target;
      let delta = wrap(index - base, total);
      if (delta > total / 2) delta -= total;
      tweenTo(base + delta, 1);
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      gsap.killTweensOf(state);
      stage.setPointerCapture(event.pointerId);
      drag.on = true;
      drag.x = drag.lx = event.clientX;
      drag.start = state.pos;
      drag.lt = performance.now();
      drag.v = 0;
      drag.moved = false;
      stage.dataset.dragging = "true";
    };
    const onMove = (event: PointerEvent) => {
      if (!drag.on) return;
      if (Math.abs(event.clientX - drag.x) > 6) drag.moved = true;
      const now = performance.now();
      const dt = Math.max(now - drag.lt, 1);
      drag.v = drag.v * 0.6 + ((event.clientX - drag.lx) / dt) * 0.4;
      drag.lx = event.clientX;
      drag.lt = now;
      state.pos = drag.start - (event.clientX - drag.x) / (width * 1.08);
      render();
    };
    const onUp = (event: PointerEvent) => {
      if (!drag.on) return;
      drag.on = false;
      stage.dataset.dragging = "false";
      if (!drag.moved) {
        const hit = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>("[data-card-index]");
        const idxAttr = hit?.dataset.cardIndex;
        if (idxAttr !== undefined) {
          const idx = Number(idxAttr);
          if (!Number.isNaN(idx)) {
            let offset = wrap(idx - state.pos, count);
            if (offset > count / 2) offset -= count;
            if (Math.abs(offset) > 0.25) {
              tweenTo(Math.round(state.pos + offset), 0.9);
              return;
            }
          }
        }
      }
      const fling = performance.now() - drag.lt < 100 ? (-drag.v * 260) / (width * 1.08) : 0;
      tweenTo(Math.round(state.pos + Math.max(Math.min(fling, 3), -3)), 0.9);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    const resize = new ResizeObserver(() => {
      measure();
      render();
    });
    const timer =
      autoplay > 0 && !reduce
        ? window.setInterval(() => {
            if (visible && !drag.on && !gsap.isTweening(state) && !document.hidden) goRef.current(1);
          }, autoplay * 1000)
        : 0;

    measure();
    render();
    observer.observe(stage);
    resize.observe(els[0]);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    return () => {
      window.clearInterval(timer);
      gsap.killTweensOf(state);
      observer.disconnect();
      resize.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, [count, total, curve, autoplay]);

  if (!total) return null;

  return (
    <div
      ref={bleedRef}
      className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none"
    >
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        className={cn(
          "flex w-full flex-col items-center gap-[clamp(1.75rem,3.5svh,2.75rem)] overflow-x-clip py-4",
          className,
        )}
      >
        <div
          ref={stageRef}
          data-demo-stage
          data-dragging="false"
          className="grid w-full cursor-grab touch-pan-y select-none place-items-center py-6 [perspective:120em] data-[dragging=true]:cursor-grabbing"
        >
          {cards.map((item, i) => {
            const isActiveSlide = i % total === active;
            const isDuplicate = i >= total;
            return (
              <div
                key={`${item.title}-${i}`}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                data-card-index={i}
                aria-hidden={!isActiveSlide || isDuplicate ? true : undefined}
                className={cn(
                  "flex w-[16.5rem] flex-col gap-3.5 rounded-[var(--radius-card)] border bg-card p-2.5 pb-5 text-card-foreground will-change-transform [grid-area:1/1] md:w-[20.5rem]",
                  isActiveSlide
                    ? "border-foreground/15 shadow-[0_32px_90px_-28px_rgba(13,13,12,0.34)]"
                    : "border-border/80 shadow-[0_14px_34px_-22px_rgba(13,13,12,0.22)]",
                )}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-image)] bg-muted">
                  <Media
                    src={item.imageSrc}
                    alt={item.imageAlt ?? item.title}
                    draggable={false}
                    loading={i < total ? "eager" : "lazy"}
                    decoding="async"
                    className={cn(
                      "pointer-events-none absolute inset-0 h-full w-full object-cover object-top",
                      item.imageClassName ?? "saturate-[0.76] contrast-[1.03] brightness-[0.98] sepia-[0.04]",
                    )}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[var(--radius-image)] bg-accent/[0.05] mix-blend-multiply"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[var(--radius-image)] bg-gradient-to-t from-deep/30 via-transparent to-deep/10 ring-1 ring-inset ring-foreground/10"
                  />
                </div>
                <div data-effect-copy className="flex flex-col gap-1 px-2 text-left">
                  <h3 className="w-full truncate font-heading text-[length:var(--text-h3)] font-medium leading-[1.2] tracking-[-0.02em] text-foreground">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="truncate text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 px-[var(--gutter)] sm:gap-5">
          <button
            type="button"
            onClick={() => goRef.current(-1)}
            className="btn-secondary min-h-[2.65rem] px-5 text-[length:var(--text-small)]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{prevLabel}</span>
          </button>

          <div className="flex items-center gap-2" aria-label={ariaLabel}>
            {items.map((item, i) => {
              const isCurrent = i === active;
              return (
                <button
                  key={`dot-${item.title}-${i}`}
                  type="button"
                  aria-label={item.title}
                  aria-current={isCurrent ? true : undefined}
                  onClick={() => goToRef.current(i)}
                  className={cn(
                    "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                    isCurrent ? "w-7 bg-foreground" : "w-1.5 bg-foreground/25 hover:bg-foreground/45",
                  )}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => goRef.current(1)}
            className="btn-primary min-h-[2.65rem] px-5 text-[length:var(--text-small)]"
          >
            <span>{nextLabel}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>

        <p className="text-[length:var(--text-label)] font-medium tabular-nums text-muted-foreground">
          {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
};

export default SpatialCardSlider;
