import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight, CalendarCheck2, Check, Clock, MessageSquareText, Sparkle } from "lucide-react";
import FluidPanel from "@/components/kit/FluidPanel";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

type Button = { text: string; href: string };

type HeroKeynoteShowcaseProps = {
  tag?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  introDelay?: number;
  className?: string;
};

export default function HeroKeynoteShowcase({
  tag = "AI Marketing & Sales Systems",
  title = "Give every inquiry a clear path",
  mutedTitle = "to a booked appointment.",
  description = "NuvaLuxe Collective builds websites and AI follow-up systems that capture inquiries, respond after hours, and help your team book appointments.",
  primaryButton = { text: "Request My Free Digital Presence Audit", href: "#contact" },
  secondaryButton = { text: "See How It Works", href: "#process" },
  introDelay = 0,
  className = "",
}: HeroKeynoteShowcaseProps) {
  const reduce = useReducedMotion();
  const { ease, base, slow } = useKitMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const stageY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(pointerX, { stiffness: 120, damping: 22, mass: 0.6 });
  const rotateX = useSpring(pointerY, { stiffness: 120, damping: 22, mass: 0.6 });

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = node.getBoundingClientRect();
      pointerX.set(((e.clientX - rect.left) / rect.width - 0.5) * 6);
      pointerY.set(-((e.clientY - rect.top) / rect.height - 0.5) * 6);
    };
    const onLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };
    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);
    return () => {
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce, pointerX, pointerY]);

  const rise = (index: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: base * 0.95, ease, delay: introDelay + 0.16 + index * 0.06 },
  });

  const stageCard = (index: number) => ({
    initial: reduce ? false : { opacity: 0, y: 26, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: slow * 0.72, ease, delay: introDelay + 0.42 + index * 0.14 },
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className={`relative min-h-svh overflow-x-clip bg-background pt-[6.25rem] pb-10 lg:flex lg:items-center lg:pb-12 lg:pt-[5.5rem] ${className}`}
    >
      <div className="mx-auto grid w-[var(--container)] items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <motion.div
          style={reduce ? undefined : { y: textY, opacity: textOpacity }}
          className="flex flex-col items-start lg:col-span-6 lg:pr-6"
        >
          <motion.div
            {...rise(0)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-foreground/80 backdrop-blur-sm"
          >
            <span className="flex size-4 items-center justify-center rounded-full bg-accent/15 text-accent">
              <Sparkle aria-hidden="true" size={10} fill="currentColor" />
            </span>
            <p className="text-[length:var(--text-label)] font-medium tracking-[0.02em] leading-none">{tag}</p>
          </motion.div>

          <MutedAccentTitle
            as="h1"
            text={title}
            muted={mutedTitle}
            play
            delay={introDelay + 0.06}
            className="mt-7 max-w-[14ch] text-[length:var(--text-display)] font-medium leading-[1.01] tracking-[-0.045em]"
          />

          {description && (
            <motion.p
              {...rise(2)}
              className="mt-7 max-w-[33rem] text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
            >
              {description}
            </motion.p>
          )}

          {(primaryButton || secondaryButton) && (
            <motion.div {...rise(3)} className="mt-9 flex flex-wrap items-center gap-3">
              {primaryButton && (
                <a href={primaryButton.href} className="btn-primary group">
                  <p>{primaryButton.text}</p>
                  <ArrowRight
                    aria-hidden="true"
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </a>
              )}
              {secondaryButton && (
                <a href={secondaryButton.href} className="btn-secondary">
                  <p>{secondaryButton.text}</p>
                </a>
              )}
            </motion.div>
          )}

          <motion.div
            {...rise(4)}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border/80 pt-6 text-[length:var(--text-label)] text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              <p>Replies in seconds after hours</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-foreground/40" aria-hidden="true" />
              <p>Direct CRM &amp; calendar sync</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: slow * 0.85, ease, delay: introDelay + 0.12 }}
          className="relative lg:col-span-6"
        >
          <motion.div style={reduce ? undefined : { y: stageY, scale: stageScale }} className="will-change-transform">
            <FluidPanel
              seed={7}
              className="relative overflow-hidden rounded-[1.75rem] border border-foreground/10 p-5 shadow-[0_32px_80px_-24px_rgba(13,13,12,0.28)] sm:p-7 lg:p-9"
            >
              <motion.div
                style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1400 }}
                className="relative z-10 mx-auto flex max-w-[30rem] flex-col gap-3.5 will-change-transform"
              >
                <div className="mb-1 flex items-center justify-between px-1 text-[length:var(--text-label)] text-white/70">
                  <div className="flex items-center gap-2">
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex size-2 rounded-full bg-accent" />
                    </span>
                    <p className="font-medium tracking-[0.02em] text-white/90">Live inquiry flow</p>
                  </div>
                  <p className="tabular-nums text-white/65">8:47 PM</p>
                </div>

                {/* Stage 1: Incoming Inquiry */}
                <motion.div
                  {...stageCard(0)}
                  className="rounded-[1.125rem] border border-white/12 bg-black/55 p-4 text-white backdrop-blur-xl"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-7 items-center justify-center rounded-full bg-white/10 text-white/90">
                        <MessageSquareText aria-hidden="true" size={14} />
                      </span>
                      <div>
                        <p className="text-[length:var(--text-small)] font-medium leading-tight text-white">New web inquiry</p>
                        <p className="text-[length:0.7rem] text-white/55">Estimate request · After hours</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[length:0.6875rem] tabular-nums text-white/70">
                      8:47 PM
                    </span>
                  </div>
                  <p className="mt-3 text-[length:var(--text-small)] leading-[1.45] text-white/85">
                    “Hi, looking for a consultation on Oakridge Dr. Do you have availability this week?”
                  </p>
                </motion.div>

                {/* Stage 2: Instant AI Reply */}
                <motion.div
                  {...stageCard(1)}
                  className="ml-4 rounded-[1.125rem] border border-white/15 bg-white/12 p-4 text-white backdrop-blur-xl sm:ml-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="flex size-6 items-center justify-center rounded-full bg-accent text-accent-foreground">
                        <Clock aria-hidden="true" size={12} />
                      </span>
                      <p className="text-[length:0.8125rem] font-medium text-white">NuvaLuxe AI reply</p>
                    </div>
                    <span className="text-[length:0.6875rem] tabular-nums text-accent">18 sec later</span>
                  </div>
                  <p className="mt-2.5 text-[length:var(--text-small)] leading-[1.45] text-white/90">
                    “Received — happy to help. I have Thursday at 10:30 AM or Friday at 2:00 PM open. Which works best?”
                  </p>
                </motion.div>

                {/* Stage 3: Booking Confirmed (Hero Climax) */}
                <motion.div
                  {...stageCard(2)}
                  className="relative overflow-hidden rounded-[1.25rem] border border-accent/50 bg-[#121210]/90 p-5 text-white shadow-[0_0_0_1px_rgba(201,162,39,0.22),0_20px_50px_-15px_rgba(201,162,39,0.35)] backdrop-blur-2xl"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full bg-accent/25 blur-3xl"
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                        <CalendarCheck2 aria-hidden="true" size={19} />
                      </span>
                      <div>
                        <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.06em] text-accent">
                          Booking confirmed
                        </p>
                        <p className="mt-0.5 font-heading text-[length:1.25rem] font-medium leading-tight tracking-[-0.025em] text-white">
                          Thu, 10:30 AM
                        </p>
                      </div>
                    </div>
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-accent">
                      <Check aria-hidden="true" size={13} strokeWidth={2.5} />
                    </span>
                  </div>
                  <div className="relative mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[length:0.75rem] text-white/70">
                    <p>Synced to CRM &amp; team calendar</p>
                    <p className="tabular-nums text-white/90">8:49 PM · 2 min total</p>
                  </div>
                </motion.div>
              </motion.div>
            </FluidPanel>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
