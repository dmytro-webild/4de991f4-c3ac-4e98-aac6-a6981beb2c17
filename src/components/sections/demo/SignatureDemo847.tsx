import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CalendarCheck2,
  Check,
  ChevronLeft,
  ChevronRight,
  Database,
  Inbox,
  Pause,
  Play,
  Sparkle,
} from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

export type DemoStep = {
  id: string;
  time: string;
  title: string;
  shortLabel: string;
  summary: string;
  badge: string;
};

type SignatureDemo847Props = {
  tag?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  className?: string;
};

const STEPS: DemoStep[] = [
  {
    id: "captured",
    time: "8:47 PM",
    title: "Inquiry Captured",
    shortLabel: "Captured",
    summary: "An after-hours estimate request lands from your website or paid ad. Zero waiting in an inbox overnight.",
    badge: "Website Form",
  },
  {
    id: "replied",
    time: "8:47 PM",
    title: "Instant AI Reply",
    shortLabel: "AI Reply",
    summary: "Within seconds, the system replies in your brand voice — warm, clear, and focused on moving the request forward.",
    badge: "18 sec reply",
  },
  {
    id: "qualified",
    time: "8:48 PM",
    title: "Smart Qualification",
    shortLabel: "Qualify",
    summary: "Automated follow-up confirms address, scope, and urgency so your team never walks into a blind call.",
    badge: "Lead Qualified",
  },
  {
    id: "selected",
    time: "8:49 PM",
    title: "Time Slot Selected",
    shortLabel: "Time Slot",
    summary: "The prospect picks a real opening from your live calendar right inside the text thread — no phone tag.",
    badge: "Calendar Sync",
  },
  {
    id: "booked",
    time: "8:49 PM",
    title: "Booking Confirmed",
    shortLabel: "Confirmed",
    summary: "Appointment locked, reminders scheduled, and the full conversation history delivered cleanly to your CRM.",
    badge: "Confirmed",
  },
];

const AUTO_INTERVAL_MS = 3800;

export default function SignatureDemo847({
  tag = "Illustrative workflow",
  title = "What happens when a lead comes in",
  mutedTitle = "at 8:47 p.m.?",
  description = "Step through the quiet choreography from late-night inquiry to confirmed appointment — captured, replied to, qualified, and booked in under two minutes.",
  ctaText = "Request My Free Digital Presence Audit",
  ctaHref = "#contact",
  className = "",
}: SignatureDemo847Props) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileTabListRef = useRef<HTMLDivElement | null>(null);
  const mobileTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const feedRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!playing || reduce) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % STEPS.length);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [playing, reduce]);

  useEffect(() => {
    const container = mobileTabListRef.current;
    const pill = mobileTabRefs.current[active];
    if (!container || !pill) return;
    const targetLeft = pill.offsetLeft - container.clientWidth / 2 + pill.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reduce ? "auto" : "smooth",
    });
  }, [active, reduce]);

  useEffect(() => {
    const feed = feedRef.current;
    if (!feed) return;
    if (feed.scrollHeight <= feed.clientHeight + 4) {
      if (feed.scrollTop > 0) feed.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      return;
    }
    const raf = window.requestAnimationFrame(() => {
      feed.scrollTo({
        top: active === 0 ? 0 : feed.scrollHeight,
        behavior: reduce ? "auto" : "smooth",
      });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [active, playing, reduce]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (index + 1) % STEPS.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (index - 1 + STEPS.length) % STEPS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = STEPS.length - 1;
    else return;
    e.preventDefault();
    setPlaying(false);
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const selectStep = (index: number) => {
    setPlaying(false);
    setActive(index);
  };

  const stepBy = (delta: number) => {
    setPlaying(false);
    setActive((prev) => (prev + delta + STEPS.length) % STEPS.length);
  };

  const togglePlay = () => {
    setPlaying((prev) => {
      if (!prev && active === STEPS.length - 1) setActive(0);
      return !prev;
    });
  };

  const current = STEPS[active];
  const progressRatio = (active + 1) / STEPS.length;

  return (
    <section
      aria-label="Interactive 8:47 PM workflow demonstration"
      className={`relative overflow-x-clip bg-background py-[var(--section-space)] ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-[44rem]">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-foreground/80">
              <Sparkle aria-hidden="true" size={11} className="text-accent" fill="currentColor" />
              <p className="text-[length:var(--text-label)] font-medium leading-none">{tag}</p>
            </div>
            <MutedAccentTitle
              as="h2"
              text={title}
              muted={mutedTitle}
              className="mt-4 text-[length:var(--text-h1)] font-medium leading-[1.03] tracking-[-0.045em] sm:mt-6"
            />
            <p className="mt-3.5 max-w-[38rem] text-[length:var(--text-body)] leading-[1.55] text-muted-foreground sm:mt-5 sm:text-[length:var(--text-body-lg)] sm:leading-[1.6]">
              {description}
            </p>
          </div>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={togglePlay}
              aria-pressed={playing}
              className="btn-secondary min-h-[2.6rem] gap-2 px-4 text-[length:0.8125rem]"
            >
              {playing ? <Pause aria-hidden="true" size={14} /> : <Play aria-hidden="true" size={14} />}
              <span>{playing ? "Pause walkthrough" : "Auto-play demo"}</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid items-stretch gap-3.5 sm:mt-8 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          {/* Mobile: Auto-centering step pills + animated active summary */}
          <div className="flex flex-col gap-2.5 lg:hidden">
            <div
              ref={mobileTabListRef}
              role="tablist"
              aria-label="8:47 PM workflow steps mobile"
              className="relative flex gap-2 overflow-x-auto px-0.5 py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {STEPS.map((step, i) => {
                const isActive = i === active;
                const isDone = i < active;
                return (
                  <button
                    key={`mobile-${step.id}`}
                    ref={(el) => {
                      mobileTabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectStep(i)}
                    className={`inline-flex min-h-[2.375rem] shrink-0 items-center gap-1.5 rounded-full border px-3 text-[0.75rem] font-medium whitespace-nowrap transition-colors active:scale-95 ${
                      isActive
                        ? "border-foreground bg-foreground text-background"
                        : isDone
                          ? "border-accent/40 bg-accent/15 text-foreground"
                          : "border-border bg-card text-muted-foreground"
                    }`}
                  >
                    {isDone ? (
                      <Check aria-hidden="true" size={12} strokeWidth={2.5} className="text-accent" />
                    ) : (
                      <span className="tabular-nums opacity-75">0{i + 1}</span>
                    )}
                    <span>{step.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative overflow-hidden rounded-[1rem] border border-border/80 bg-card px-4 py-3">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`mobile-summary-${current.id}`}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[length:var(--text-small)] font-medium text-foreground">
                      <span className="tabular-nums text-muted-foreground">0{active + 1}</span>
                      <span className="mx-1.5 text-muted-foreground/60">·</span>
                      {current.title}
                    </p>
                    <span className="shrink-0 rounded-full border border-border bg-background px-2 py-0.5 text-[0.6875rem] font-medium tabular-nums text-muted-foreground">
                      {active + 1}/{STEPS.length} · {current.time}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.8125rem] leading-[1.45] text-muted-foreground">
                    {current.summary}
                  </p>
                </motion.div>
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="mt-2.5 h-[2px] w-full overflow-hidden rounded-full bg-border"
              >
                <motion.div
                  className="h-full origin-left bg-accent"
                  initial={false}
                  animate={{ scaleX: progressRatio }}
                  transition={{ duration: reduce ? 0 : 0.35, ease }}
                />
              </div>
            </div>
          </div>

          {/* Desktop: Interactive Step Selector */}
          <div
            role="tablist"
            aria-label="8:47 PM workflow steps"
            aria-orientation="vertical"
            className="hidden flex-col gap-2.5 lg:col-span-5 lg:flex"
          >
            {STEPS.map((step, i) => {
              const isActive = i === active;
              const isDone = i < active;
              return (
                <button
                  key={step.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`demo-tab-${step.id}`}
                  aria-selected={isActive}
                  aria-controls={`demo-panel-${step.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => selectStep(i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  className={`group relative flex w-full items-start gap-4 rounded-[1.125rem] border p-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:p-5 ${
                    isActive
                      ? "border-foreground/15 bg-card shadow-[0_14px_34px_-22px_rgba(13,13,12,0.22)]"
                      : "border-border/70 bg-transparent hover:border-foreground/15 hover:bg-card/55"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="demo-active-rail"
                      aria-hidden="true"
                      transition={{ duration: base * 0.6, ease }}
                      className="absolute bottom-3 left-0 top-3 w-[3px] rounded-full bg-accent"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-[length:0.75rem] font-medium tabular-nums transition-colors duration-300 ${
                      isActive
                        ? "bg-foreground text-background"
                        : isDone
                          ? "bg-accent/20 text-foreground"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {isDone ? <Check size={13} strokeWidth={2.5} /> : `0${i + 1}`}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={`text-[length:var(--text-body)] font-medium leading-tight tracking-[-0.015em] ${
                          isActive ? "text-foreground" : "text-foreground/75 group-hover:text-foreground"
                        }`}
                      >
                        {step.title}
                      </p>
                      <span className="shrink-0 text-[length:0.7rem] font-medium tabular-nums text-muted-foreground">
                        {step.time}
                      </span>
                    </div>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          initial={reduce ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={reduce ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: base * 0.45, ease }}
                          className="overflow-hidden pt-2 text-[length:var(--text-small)] leading-[1.55] text-muted-foreground"
                        >
                          {step.summary}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dark Obsidian Product Stage */}
          <div className="relative flex flex-col overflow-hidden rounded-[1.375rem] border border-foreground/10 bg-deep p-4 text-white shadow-[0_32px_90px_-28px_rgba(13,13,12,0.45)] sm:rounded-[1.75rem] sm:p-7 lg:col-span-7 lg:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/18 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-white/[0.04] blur-[80px]"
            />

            {/* Stage Top Chrome */}
            <div className="relative flex items-center justify-between gap-2.5 border-b border-white/10 pb-3.5 sm:gap-4 sm:pb-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-accent">
                  {active === 4 ? (
                    <CalendarCheck2 aria-hidden="true" size={16} />
                  ) : active === 0 ? (
                    <Inbox aria-hidden="true" size={16} />
                  ) : (
                    <Database aria-hidden="true" size={16} />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[length:var(--text-small)] font-medium text-white">NuvaLuxe Pipeline</p>
                  <p className="truncate text-[length:0.6875rem] text-white/55 sm:text-[length:0.7rem]">
                    Illustrative SMS &amp; CRM thread
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 sm:gap-2 sm:px-3">
                <span className="relative flex size-1.5 shrink-0" aria-hidden="true">
                  {playing && !reduce && (
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-80" />
                  )}
                  <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                </span>
                <span className="text-[length:0.6875rem] font-medium tabular-nums whitespace-nowrap text-white/85 sm:text-[length:0.7rem]">
                  {current.time}
                  <span className="hidden sm:inline"> · {current.badge}</span>
                </span>
              </div>

              {playing && !reduce && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px left-0 right-0 h-[2px] overflow-hidden bg-white/10"
                >
                  <motion.div
                    key={`timer-${active}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_INTERVAL_MS / 1000, ease: "linear" }}
                    className="h-full origin-left bg-accent"
                  />
                </div>
              )}
            </div>

            {/* Live Accumulating Conversation */}
            <div
              role="tabpanel"
              id={`demo-panel-${current.id}`}
              aria-labelledby={`demo-tab-${current.id}`}
              className="relative flex flex-1 flex-col justify-between gap-4 lg:gap-5"
            >
              <div
                ref={feedRef}
                className="flex h-[19.5rem] flex-col gap-3 overflow-y-auto overscroll-contain py-4 pr-1 sm:h-[22rem] lg:h-auto lg:overflow-visible lg:py-0 lg:pt-6 lg:pr-0 [scrollbar-color:rgba(255,255,255,0.18)_transparent] [scrollbar-width:thin]"
              >
                {/* Step 0: Inquiry */}
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease }}
                  className="max-w-[92%] shrink-0 self-start rounded-[1.125rem] rounded-tl-sm border border-white/10 bg-white/[0.08] px-3.5 py-2.5 sm:max-w-[85%] sm:px-4 sm:py-3"
                >
                  <p className="text-[length:var(--text-small)] leading-[1.48] text-white/95 sm:leading-[1.5]">
                    Hi, we’d like an estimate for replacing our main HVAC unit on Oakridge Dr. Free sometime this week?
                  </p>
                  <p className="mt-1.5 text-[length:0.6875rem] tabular-nums text-white/45">Homeowner · 8:47 PM</p>
                </motion.div>

                {/* Step 1+: Instant AI Reply */}
                <AnimatePresence>
                  {active >= 1 && (
                    <motion.div
                      key="msg-reply"
                      initial={reduce ? false : { opacity: 0, y: 14, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reduce ? undefined : { opacity: 0, y: 6 }}
                      transition={{ duration: 0.45, ease }}
                      className="max-w-[92%] shrink-0 self-end rounded-[1.125rem] rounded-tr-sm border border-accent/25 bg-accent/16 px-3.5 py-2.5 sm:max-w-[88%] sm:px-4 sm:py-3"
                    >
                      <p className="text-[length:var(--text-small)] leading-[1.48] text-white sm:leading-[1.5]">
                        Received — thanks for reaching out. We can certainly help with Oakridge Dr. To confirm your best tech, is this a full replacement or repair, and how urgent is it?
                      </p>
                      <p className="mt-1.5 text-right text-[length:0.6875rem] tabular-nums text-accent">
                        NuvaLuxe AI · 8:47 PM (18 sec)
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Step 2+: Qualified */}
                <AnimatePresence>
                  {active >= 2 && (
                    <motion.div
                      key="msg-qualify"
                      initial={reduce ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: 6 }}
                      transition={{ duration: 0.45, ease }}
                      className="flex shrink-0 flex-col gap-2"
                    >
                      <div className="max-w-[92%] self-start rounded-[1.125rem] rounded-tl-sm border border-white/10 bg-white/[0.08] px-3.5 py-2.5 sm:max-w-[80%] sm:px-4 sm:py-3">
                        <p className="text-[length:var(--text-small)] leading-[1.48] text-white/95 sm:leading-[1.5]">
                          Full replacement — unit is 15 years old and struggling in the heat. Hoping for this week.
                        </p>
                        <p className="mt-1.5 text-[length:0.6875rem] tabular-nums text-white/45">Homeowner · 8:48 PM</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-0.5 sm:gap-2 sm:pt-1">
                        {["Address valid", "Full replacement", "High urgency"].map((chip) => (
                          <span
                            key={chip}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 text-[length:0.7rem] text-white/80"
                          >
                            <Check aria-hidden="true" size={11} className="text-accent" strokeWidth={2.5} />
                            {chip}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Step 3+: Slot Selected */}
                <AnimatePresence>
                  {active >= 3 && (
                    <motion.div
                      key="msg-slot"
                      initial={reduce ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: 6 }}
                      transition={{ duration: 0.45, ease }}
                      className="max-w-[92%] shrink-0 self-end rounded-[1.125rem] rounded-tr-sm border border-white/12 bg-white/[0.09] px-3.5 py-2.5 sm:max-w-[88%] sm:px-4 sm:py-3"
                    >
                      <p className="text-[length:var(--text-small)] text-white/90">Available consultation openings:</p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        <span className="rounded-full border border-accent bg-accent px-3 py-1 text-[length:0.75rem] font-medium text-accent-foreground">
                          Thu · 10:30 AM ✓
                        </span>
                        <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[length:0.75rem] text-white/60">
                          Fri · 2:00 PM
                        </span>
                      </div>
                      <p className="mt-2 text-right text-[length:0.6875rem] tabular-nums text-white/50">
                        Selected · 8:49 PM
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Step 4: Climax Booking Confirmed Card */}
                <AnimatePresence>
                  {active === 4 && (
                    <motion.div
                      key="msg-confirmed"
                      initial={reduce ? false : { opacity: 0, y: 18, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reduce ? undefined : { opacity: 0, y: 8 }}
                      transition={{ duration: 0.55, ease }}
                      className="relative mt-1 shrink-0 overflow-hidden rounded-[1.125rem] border border-accent/60 bg-gradient-to-br from-accent/22 via-[#181713] to-[#11110f] p-4 shadow-[0_0_0_1px_rgba(201,162,39,0.28),0_20px_60px_-20px_rgba(201,162,39,0.45)] sm:mt-2 sm:rounded-[1.25rem] sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                        <div className="flex items-center gap-3 sm:gap-3.5">
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground sm:size-11">
                            <CalendarCheck2 aria-hidden="true" size={18} className="sm:size-5" />
                          </span>
                          <div>
                            <p className="text-[length:0.6875rem] font-medium uppercase tracking-[0.08em] text-accent sm:text-[length:0.7rem]">
                              Appointment confirmed
                            </p>
                            <p className="mt-0.5 font-heading text-[1.25rem] font-medium leading-none tracking-[-0.03em] text-white sm:text-[length:1.5rem]">
                              Thursday, 10:30 AM
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[length:0.7rem] tabular-nums text-white/90 sm:px-3 sm:text-[length:0.75rem]">
                          Total time: 1m 48s
                        </span>
                      </div>
                      <p className="mt-3 border-t border-white/10 pt-2.5 text-[0.8125rem] leading-[1.45] text-white/75 sm:mt-4 sm:pt-3 sm:text-[length:var(--text-small)]">
                        CRM deal created, SMS reminder scheduled for Wednesday 10:30 AM, and your team notified with full transcript.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Live typing indicator during auto-play */}
                <AnimatePresence>
                  {playing && !reduce && active < STEPS.length - 1 && (
                    <motion.div
                      key={`typing-${active}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      aria-hidden="true"
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 ${
                        active === 0 || active === 2 ? "self-end" : "self-start"
                      }`}
                    >
                      <span className="size-1.5 animate-pulse rounded-full bg-accent/80" />
                      <span className="size-1.5 animate-pulse rounded-full bg-accent/65 [animation-delay:150ms]" />
                      <span className="size-1.5 animate-pulse rounded-full bg-accent/50 [animation-delay:300ms]" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Thumb-Friendly Playback Dock + Footer Action */}
              <div className="relative flex flex-col gap-3 border-t border-white/10 pt-3.5 lg:hidden">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepBy(-1)}
                    aria-label="Previous step"
                    className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/12 active:scale-95"
                  >
                    <ChevronLeft aria-hidden="true" size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-pressed={playing}
                    className={`inline-flex min-h-[2.75rem] flex-1 items-center justify-center gap-2 rounded-full px-4 text-[length:var(--text-small)] font-medium transition-all active:scale-[0.98] ${
                      playing
                        ? "border border-white/20 bg-white/12 text-white"
                        : "bg-accent text-accent-foreground hover:brightness-105"
                    }`}
                  >
                    {playing ? <Pause aria-hidden="true" size={15} /> : <Play aria-hidden="true" size={15} />}
                    <span>{playing ? "Pause walkthrough" : "Auto-play demo"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => stepBy(1)}
                    aria-label="Next step"
                    className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/12 active:scale-95"
                  >
                    <ChevronRight aria-hidden="true" size={18} />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {STEPS.map((s, idx) => (
                      <span
                        key={`dot-mobile-${s.id}`}
                        className={`h-1 rounded-full transition-all duration-300 ${
                          idx === active ? "w-6 bg-accent" : idx < active ? "w-2 bg-accent/55" : "w-2 bg-white/20"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[0.6875rem] font-medium tabular-nums text-white/55">
                    {playing ? "Playing" : current.badge}
                  </span>
                </div>

                <a
                  href={ctaHref}
                  className="inline-flex min-h-[2.625rem] items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-center text-[0.8125rem] font-medium leading-tight text-white/95 transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <span>{ctaText}</span>
                  <ArrowRight aria-hidden="true" size={14} className="shrink-0" />
                </a>
              </div>

              {/* Desktop Progress + Footer Action */}
              <div className="relative mt-4 hidden flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 lg:flex">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {STEPS.map((s, idx) => (
                    <span
                      key={s.id}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        idx === active ? "w-7 bg-accent" : idx < active ? "w-2.5 bg-accent/55" : "w-2.5 bg-white/20"
                      }`}
                    />
                  ))}
                </div>
                <a
                  href={ctaHref}
                  className="inline-flex items-center gap-2 text-[length:var(--text-small)] font-medium text-white transition-colors hover:text-accent"
                >
                  <span>{ctaText}</span>
                  <ArrowRight aria-hidden="true" size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
