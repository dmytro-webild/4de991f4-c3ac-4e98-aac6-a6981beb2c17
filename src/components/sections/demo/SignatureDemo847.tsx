import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ArrowRight,
  BellRing,
  CalendarCheck2,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Database,
  Inbox,
  MapPin,
  MessageSquareText,
  Pause,
  Play,
  RotateCcw,
  Sparkle,
  Zap,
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

type ViewMode = "with" | "without";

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
    summary:
      "An after-hours estimate request lands from your website or paid ad. Zero waiting in an inbox overnight.",
    badge: "Website Form",
  },
  {
    id: "replied",
    time: "8:47 PM",
    title: "Instant AI Reply",
    shortLabel: "AI Reply",
    summary:
      "Within seconds, the system replies in your brand voice — warm, clear, and focused on moving the request forward.",
    badge: "18 sec reply",
  },
  {
    id: "qualified",
    time: "8:48 PM",
    title: "Smart Qualification",
    shortLabel: "Qualify",
    summary:
      "Automated follow-up confirms address, scope, and urgency so your team never walks into a blind call.",
    badge: "Lead Qualified",
  },
  {
    id: "selected",
    time: "8:49 PM",
    title: "Time Slot Selected",
    shortLabel: "Time Slot",
    summary:
      "The prospect picks a real opening from your live calendar right inside the text thread — no phone tag.",
    badge: "Calendar Sync",
  },
  {
    id: "booked",
    time: "8:49 PM",
    title: "Booking Confirmed",
    shortLabel: "Confirmed",
    summary:
      "Appointment locked, reminders scheduled, and the full conversation history delivered cleanly to your CRM.",
    badge: "Confirmed",
  },
];

const WITHOUT_TIMELINE = [
  {
    id: "missed-form",
    time: "8:47 PM",
    label: "Inquiry arrives",
    text: "“Hi, we’d like an estimate for replacing our main HVAC unit on Oakridge Dr. Free sometime this week?”",
    status: "Sitting in inbox",
    tone: "muted" as const,
  },
  {
    id: "missed-wait",
    time: "10:12 PM",
    label: "No response yet",
    text: "The homeowner checks the next result on Google and messages a business that answers right away.",
    status: "Going cold",
    tone: "warn" as const,
  },
  {
    id: "missed-morning",
    time: "8:15 AM",
    label: "Next-morning reply",
    text: "“Hi! Sorry we missed this — thanks for reaching out. When are you free for an estimate?”",
    status: "11h 28m late",
    tone: "warn" as const,
  },
  {
    id: "missed-lost",
    time: "8:42 AM",
    label: "Deal already gone",
    text: "“Thanks, but we already booked someone who got back to us last night.”",
    status: "Revenue lost",
    tone: "lost" as const,
  },
];

const QUALIFICATION_FIELDS = [
  { label: "Address", value: "Oakridge Dr" },
  { label: "Scope", value: "Full replacement" },
  { label: "Urgency", value: "This week (high)" },
];

const CONFIRMATION_ACTIONS = [
  "CRM deal created with transcript",
  "SMS reminder set for Wed, 10:30 AM",
  "Your team alerted instantly",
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
  const [mode, setMode] = useState<ViewMode>("with");
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [playing, setPlaying] = useState(false);

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!playing || mode !== "with" || reduce) return;
    const id = window.setInterval(() => {
      setDirection(1);
      setActive((prev) => {
        if (prev >= STEPS.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [playing, mode, reduce]);

  const goToStep = (next: number) => {
    const clamped = (next + STEPS.length) % STEPS.length;
    setDirection(clamped >= active ? 1 : -1);
    setPlaying(false);
    setActive(clamped);
  };

  const stepBy = (delta: number) => {
    const next = active + delta;
    if (next < 0 || next >= STEPS.length) return;
    setDirection(delta >= 0 ? 1 : -1);
    setPlaying(false);
    setActive(next);
  };

  const switchMode = (nextMode: ViewMode) => {
    setMode(nextMode);
    if (nextMode === "without") {
      setPlaying(false);
    }
  };

  const togglePlay = () => {
    if (mode !== "with") {
      setMode("with");
      setActive(0);
      setDirection(1);
      setPlaying(true);
      return;
    }
    setPlaying((prev) => {
      if (!prev && active === STEPS.length - 1) {
        setDirection(1);
        setActive(0);
      }
      return !prev;
    });
  };

  const handleKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let next = index;
    if (e.key === "ArrowDown" || e.key === "ArrowRight")
      next = (index + 1) % STEPS.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
      next = (index - 1 + STEPS.length) % STEPS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = STEPS.length - 1;
    else return;
    e.preventDefault();
    goToStep(next);
    tabRefs.current[next]?.focus();
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || mode !== "with") return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
    if (dx < 0 && active < STEPS.length - 1) {
      stepBy(1);
    } else if (dx > 0 && active > 0) {
      stepBy(-1);
    }
  };

  const current = STEPS[active];
  const isLastStep = active === STEPS.length - 1;
  const isFirstStep = active === 0;

  const renderMobileStepVisual = () => {
    switch (active) {
      case 0:
        return (
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center justify-between rounded-[0.875rem] border border-white/10 bg-white/[0.05] px-3.5 py-2.5">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Inbox aria-hidden="true" size={15} />
                </span>
                <div>
                  <p className="text-[0.8125rem] font-medium leading-tight text-white">
                    New website form
                  </p>
                  <p className="text-[0.6875rem] text-white/55">
                    After-hours estimate request
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-accent/35 bg-accent/15 px-2 py-0.5 text-[0.6875rem] font-medium text-accent">
                <span className="size-1.5 rounded-full bg-accent" />
                Live
              </span>
            </div>

            <div className="rounded-[1.25rem] rounded-tl-sm border border-white/12 bg-white/[0.09] p-4">
              <p className="text-[0.9375rem] leading-[1.52] text-white">
                “Hi, we’d like an estimate for replacing our main HVAC unit on
                Oakridge Dr. Free sometime this week?”
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[0.6875rem] text-white/55">
                <span>Homeowner</span>
                <span className="tabular-nums">Captured · 8:47 PM</span>
              </div>
            </div>

            <div className="flex items-center gap-2 px-1 text-[0.75rem] text-white/65">
              <Zap
                aria-hidden="true"
                size={13}
                className="shrink-0 text-accent"
              />
              <span>Logged to CRM instantly — zero overnight wait.</span>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="flex flex-col gap-3">
            <div className="max-w-[88%] self-start rounded-[1rem] rounded-tl-sm border border-white/10 bg-white/[0.05] px-3.5 py-2.5 opacity-80">
              <p className="text-[0.8125rem] leading-[1.4] text-white/80">
                “...replacing our main HVAC unit on Oakridge Dr. Free this
                week?”
              </p>
            </div>

            <div className="self-stretch rounded-[1.25rem] rounded-tr-sm border border-accent/40 bg-gradient-to-br from-accent/22 via-accent/12 to-white/[0.04] p-4 shadow-[0_14px_40px_-20px_rgba(201,162,39,0.5)]">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex size-6 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <MessageSquareText aria-hidden="true" size={12} />
                  </span>
                  <p className="text-[0.75rem] font-medium text-white">
                    NuvaLuxe AI reply
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[0.6875rem] font-semibold tabular-nums text-accent-foreground">
                  <Clock aria-hidden="true" size={10} />
                  18 sec
                </span>
              </div>
              <p className="text-[0.9375rem] leading-[1.5] text-white">
                “Received — thanks for reaching out. We can certainly help with
                Oakridge Dr. Is this a full replacement or repair, and how
                urgent is it?”
              </p>
              <p className="mt-2.5 text-right text-[0.6875rem] tabular-nums text-accent">
                Sent automatically · 8:47 PM
              </p>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="flex flex-col gap-3">
            <div className="rounded-[1.125rem] rounded-tl-sm border border-white/10 bg-white/[0.08] px-4 py-3">
              <p className="text-[0.875rem] leading-[1.45] text-white/95">
                “Full replacement — unit is 15 years old and struggling in the
                heat. Hoping for this week.”
              </p>
              <p className="mt-1.5 text-[0.6875rem] tabular-nums text-white/50">
                Homeowner · 8:48 PM
              </p>
            </div>

            <div className="rounded-[1.125rem] border border-white/12 bg-white/[0.04] p-3.5">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-white/60">
                  <Database
                    aria-hidden="true"
                    size={12}
                    className="text-accent"
                  />
                  Lead Scorecard
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-accent/40 bg-accent/15 px-2 py-0.5 text-[0.6875rem] font-medium text-accent">
                  <Check aria-hidden="true" size={11} strokeWidth={2.5} />
                  Qualified
                </span>
              </div>
              <div className="divide-y divide-white/10">
                {QUALIFICATION_FIELDS.map((field) => (
                  <div
                    key={field.label}
                    className="flex items-center justify-between gap-3 py-2 first:pt-1 last:pb-0.5"
                  >
                    <span className="text-[0.75rem] text-white/55">
                      {field.label}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-white">
                      {field.label === "Address" && (
                        <MapPin
                          aria-hidden="true"
                          size={12}
                          className="text-accent"
                        />
                      )}
                      {field.value}
                      <Check
                        aria-hidden="true"
                        size={12}
                        className="text-accent"
                        strokeWidth={2.5}
                      />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="flex flex-col gap-3">
            <div className="rounded-[1.25rem] border border-white/12 bg-white/[0.05] p-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <p className="text-[0.8125rem] font-medium text-white">
                    Live calendar openings
                  </p>
                  <p className="text-[0.6875rem] text-white/55">
                    Offered right inside the SMS thread
                  </p>
                </div>
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[0.6875rem] tabular-nums text-white/75">
                  8:49 PM
                </span>
              </div>

              <div className="mt-3.5 flex flex-col gap-2.5">
                <div className="flex items-center justify-between rounded-[0.95rem] border border-accent bg-accent px-4 py-3 text-accent-foreground shadow-[0_12px_30px_-14px_rgba(201,162,39,0.75)]">
                  <div>
                    <p className="text-[0.9375rem] font-semibold leading-tight">
                      Thursday · 10:30 AM
                    </p>
                    <p className="mt-0.5 text-[0.6875rem] font-medium text-accent-foreground/75">
                      Selected by homeowner
                    </p>
                  </div>
                  <span className="flex size-7 items-center justify-center rounded-full bg-accent-foreground text-accent">
                    <Check aria-hidden="true" size={14} strokeWidth={2.75} />
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-[0.95rem] border border-white/12 bg-white/[0.03] px-4 py-3 text-white/55">
                  <div>
                    <p className="text-[0.875rem] font-medium leading-tight">
                      Friday · 2:00 PM
                    </p>
                    <p className="mt-0.5 text-[0.6875rem]">Also available</p>
                  </div>
                  <span className="size-6 rounded-full border border-white/15" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 px-1 text-[0.75rem] text-white/65">
              <Check
                aria-hidden="true"
                size={13}
                className="shrink-0 text-accent"
                strokeWidth={2.5}
              />
              <span>No back-and-forth voicemail or morning phone tag.</span>
            </div>
          </div>
        );

      case 4:
      default:
        return (
          <div className="relative overflow-hidden rounded-[1.25rem] border border-accent/65 bg-gradient-to-br from-accent/25 via-[#1a1811] to-[#10100e] p-4 shadow-[0_0_0_1px_rgba(201,162,39,0.28),0_24px_60px_-20px_rgba(201,162,39,0.5)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full bg-accent/25 blur-3xl"
            />
            <div className="relative flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <motion.span
                  initial={reduce ? false : { scale: 0.75, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.35, ease }}
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-[0_0_24px_rgba(201,162,39,0.45)]"
                >
                  <CalendarCheck2 aria-hidden="true" size={20} />
                </motion.span>
                <div>
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.09em] text-accent">
                    Appointment confirmed
                  </p>
                  <p className="mt-0.5 font-heading text-[1.375rem] font-medium leading-tight tracking-[-0.03em] text-white">
                    Thursday, 10:30 AM
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[0.6875rem] font-medium tabular-nums text-white">
                1m 48s
              </span>
            </div>

            <div className="relative mt-4 space-y-2 border-t border-white/12 pt-3.5">
              {CONFIRMATION_ACTIONS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-[0.8125rem] text-white/88"
                >
                  <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent">
                    <Check aria-hidden="true" size={10} strokeWidth={2.75} />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="relative mt-3.5 flex items-center justify-between rounded-[0.75rem] border border-white/10 bg-black/35 px-3 py-2 text-[0.6875rem] text-white/70">
              <span className="inline-flex items-center gap-1.5">
                <BellRing
                  aria-hidden="true"
                  size={12}
                  className="text-accent"
                />
                Oakridge Dr · Full replacement
              </span>
              <span className="tabular-nums text-white/90">8:49 PM</span>
            </div>
          </div>
        );
    }
  };

  return (
    <section
      aria-label="Interactive 8:47 PM workflow demonstration"
      className={`relative overflow-x-clip bg-background py-[var(--section-space)] ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header + Mode Contrast Toggle */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-[44rem]">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-foreground/80">
              <Sparkle
                aria-hidden="true"
                size={11}
                className="text-accent"
                fill="currentColor"
              />
              <p className="text-[length:var(--text-label)] font-medium leading-none">
                {tag}
              </p>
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

          <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
            {/* High-converting comparison switch */}
            <div
              role="group"
              aria-label="Compare workflow with and without NuvaLuxe"
              className="inline-flex w-full items-center rounded-full border border-border bg-card p-1 sm:w-auto"
            >
              <button
                type="button"
                onClick={() => switchMode("with")}
                aria-pressed={mode === "with"}
                className={`relative flex-1 rounded-full px-4 py-2 text-[0.8125rem] font-medium whitespace-nowrap transition-colors sm:flex-initial ${
                  mode === "with"
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {mode === "with" && (
                  <motion.span
                    layoutId="workflow-mode-pill"
                    transition={{ duration: reduce ? 0 : 0.28, ease }}
                    className="absolute inset-0 rounded-full bg-primary"
                  />
                )}
                <span className="relative z-10">With NuvaLuxe</span>
              </button>
              <button
                type="button"
                onClick={() => switchMode("without")}
                aria-pressed={mode === "without"}
                className={`relative flex-1 rounded-full px-4 py-2 text-[0.8125rem] font-medium whitespace-nowrap transition-colors sm:flex-initial ${
                  mode === "without"
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {mode === "without" && (
                  <motion.span
                    layoutId="workflow-mode-pill"
                    transition={{ duration: reduce ? 0 : 0.28, ease }}
                    className="absolute inset-0 rounded-full bg-primary"
                  />
                )}
                <span className="relative z-10">Without</span>
              </button>
            </div>

            {mode === "with" && (
              <button
                type="button"
                onClick={togglePlay}
                aria-pressed={playing}
                className="btn-secondary hidden min-h-[2.6rem] gap-2 px-4 text-[0.8125rem] lg:inline-flex"
              >
                {playing ? (
                  <Pause aria-hidden="true" size={14} />
                ) : isLastStep ? (
                  <RotateCcw aria-hidden="true" size={14} />
                ) : (
                  <Play aria-hidden="true" size={14} />
                )}
                <span>
                  {playing
                    ? "Pause walkthrough"
                    : isLastStep
                      ? "Replay demo"
                      : "Auto-play demo"}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* ============================================================
            MOBILE EXPERIENCE (< lg): Story Stage + Swipe + Contrast CTA
           ============================================================ */}
        <div className="mt-6 flex flex-col gap-3.5 lg:hidden">
          {/* Compact 3-Metric Outcome Strip */}
          <div className="grid grid-cols-3 divide-x divide-border overflow-hidden rounded-[var(--radius)] border border-border bg-card">
            {mode === "with" ? (
              <>
                <div className="px-3 py-3 text-center">
                  <p className="font-heading text-[1.125rem] font-medium leading-none tracking-[-0.03em] tabular-nums text-foreground">
                    18 sec
                  </p>
                  <p className="mt-1 text-[0.6875rem] text-muted-foreground">
                    First reply
                  </p>
                </div>
                <div className="px-3 py-3 text-center">
                  <p className="font-heading text-[1.125rem] font-medium leading-none tracking-[-0.03em] tabular-nums text-foreground">
                    1m 48s
                  </p>
                  <p className="mt-1 text-[0.6875rem] text-muted-foreground">
                    To booked
                  </p>
                </div>
                <div className="px-3 py-3 text-center">
                  <p className="font-heading text-[1.125rem] font-medium leading-none tracking-[-0.03em] tabular-nums text-foreground">
                    24/7
                  </p>
                  <p className="mt-1 text-[0.6875rem] text-muted-foreground">
                    Coverage
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="px-3 py-3 text-center">
                  <p className="font-heading text-[1.125rem] font-medium leading-none tracking-[-0.03em] tabular-nums text-foreground">
                    11+ hrs
                  </p>
                  <p className="mt-1 text-[0.6875rem] text-muted-foreground">
                    Reply delay
                  </p>
                </div>
                <div className="px-3 py-3 text-center">
                  <p className="font-heading text-[1.125rem] font-medium leading-none tracking-[-0.03em] text-foreground">
                    Cold
                  </p>
                  <p className="mt-1 text-[0.6875rem] text-muted-foreground">
                    Lead status
                  </p>
                </div>
                <div className="px-3 py-3 text-center">
                  <p className="font-heading text-[1.125rem] font-medium leading-none tracking-[-0.03em] tabular-nums text-foreground">
                    $0
                  </p>
                  <p className="mt-1 text-[0.6875rem] text-muted-foreground">
                    Won revenue
                  </p>
                </div>
              </>
            )}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {mode === "with" ? (
              <motion.div
                key="mobile-stage-with"
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease }}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative flex flex-col overflow-hidden rounded-[1.5rem] border border-foreground/12 bg-deep px-4 pb-4 pt-3.5 text-white shadow-[0_32px_90px_-28px_rgba(13,13,12,0.48)]"
              >
                {/* Ambient glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-accent/20 blur-[80px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-20 -left-16 size-48 rounded-full bg-white/[0.04] blur-[70px]"
                />

                {/* Story-style segmented progress bar */}
                <div
                  role="tablist"
                  aria-label="8:47 PM workflow steps mobile"
                  className="relative z-10 grid grid-cols-5 gap-1.5"
                >
                  {STEPS.map((step, i) => {
                    const isActive = i === active;
                    const isDone = i < active;
                    return (
                      <button
                        key={`story-seg-${step.id}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Step ${i + 1}: ${step.title}`}
                        onClick={() => goToStep(i)}
                        className="group -my-1.5 rounded-sm py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-white/18">
                          {isDone && (
                            <span className="absolute inset-0 bg-accent" />
                          )}
                          {isActive && playing && !reduce ? (
                            <motion.span
                              key={`seg-fill-${active}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{
                                duration: AUTO_INTERVAL_MS / 1000,
                                ease: "linear",
                              }}
                              className="absolute inset-0 origin-left bg-accent"
                            />
                          ) : (
                            isActive && (
                              <span className="absolute inset-0 bg-accent" />
                            )
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Compact Stage Top Bar */}
                <div className="relative mt-2 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="relative flex size-2 shrink-0" aria-hidden="true">
                      {playing && !reduce && (
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
                      )}
                      <span className="relative inline-flex size-2 rounded-full bg-accent" />
                    </span>
                    <span className="truncate text-[0.75rem] font-medium tabular-nums text-white/90">
                      0{active + 1} / 0{STEPS.length}
                      <span className="mx-1.5 text-white/30">·</span>
                      {current.time}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 text-[0.6875rem] font-medium text-white/80">
                      {current.badge}
                    </span>
                  </div>
                </div>

                {/* Animated Step Title + Scene Viewport (Zero Inner Scroll) */}
                <div className="relative mt-4 min-h-[19.75rem] flex-1">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`mobile-scene-${current.id}`}
                      initial={
                        reduce
                          ? false
                          : { opacity: 0, x: direction > 0 ? 22 : -22 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      exit={
                        reduce
                          ? undefined
                          : { opacity: 0, x: direction > 0 ? -22 : 22 }
                      }
                      transition={{ duration: 0.28, ease }}
                      className="flex flex-col"
                    >
                      <h3 className="font-heading text-[1.375rem] font-medium leading-[1.15] tracking-[-0.03em] text-white">
                        {current.title}
                      </h3>
                      <p className="mt-1.5 text-[0.875rem] leading-[1.48] text-white/70">
                        {current.summary}
                      </p>

                      <div className="mt-4">{renderMobileStepVisual()}</div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Thumb-Friendly Bottom Controls */}
                <div className="relative mt-4 flex items-center gap-2 border-t border-white/10 pt-3.5">
                  <button
                    type="button"
                    onClick={() => stepBy(-1)}
                    disabled={isFirstStep}
                    aria-label="Previous step"
                    className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors active:scale-95 disabled:opacity-35"
                  >
                    <ChevronLeft aria-hidden="true" size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-pressed={playing}
                    className={`inline-flex min-h-[2.75rem] flex-1 items-center justify-center gap-2 rounded-full px-4 text-[0.875rem] font-medium transition-all active:scale-[0.98] ${
                      playing
                        ? "border border-white/20 bg-white/12 text-white"
                        : isLastStep
                          ? "border border-white/20 bg-white/[0.08] text-white"
                          : "bg-white text-[#0d0d0c]"
                    }`}
                  >
                    {playing ? (
                      <Pause aria-hidden="true" size={15} />
                    ) : isLastStep ? (
                      <RotateCcw aria-hidden="true" size={15} />
                    ) : (
                      <Play aria-hidden="true" size={15} />
                    )}
                    <span>
                      {playing
                        ? "Pause"
                        : isLastStep
                          ? "Replay demo"
                          : "Auto-play"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => stepBy(1)}
                    disabled={isLastStep}
                    aria-label="Next step"
                    className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors active:scale-95 disabled:opacity-35"
                  >
                    <ChevronRight aria-hidden="true" size={18} />
                  </button>
                </div>

                <p className="relative mt-2.5 text-center text-[0.6875rem] text-white/45">
                  Swipe or tap arrows to step through
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="mobile-stage-without"
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease }}
                className="relative flex flex-col overflow-hidden rounded-[1.5rem] border border-destructive/25 bg-deep p-4 text-white shadow-[0_32px_90px_-28px_rgba(13,13,12,0.48)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 size-52 rounded-full bg-destructive/15 blur-[80px]"
                />
                <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-full bg-destructive/15 text-destructive">
                      <AlertCircle aria-hidden="true" size={16} />
                    </span>
                    <div>
                      <p className="text-[0.875rem] font-medium text-white">
                        Standard inbox follow-up
                      </p>
                      <p className="text-[0.6875rem] text-white/55">
                        Same 8:47 PM lead, no automation
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-destructive/35 bg-destructive/15 px-2.5 py-0.5 text-[0.6875rem] font-medium text-destructive">
                    Lost lead
                  </span>
                </div>

                <ol className="relative mt-4 space-y-3 border-l border-white/12 pl-4">
                  {WITHOUT_TIMELINE.map((item) => (
                    <li key={item.id} className="relative">
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[21px] top-1.5 size-2.5 rounded-full ${
                          item.tone === "lost"
                            ? "bg-destructive"
                            : item.tone === "warn"
                              ? "bg-accent/70"
                              : "bg-white/40"
                        }`}
                      />
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[0.8125rem] font-medium text-white">
                          {item.label}
                        </p>
                        <span
                          className={`text-[0.6875rem] font-medium tabular-nums ${
                            item.tone === "lost"
                              ? "text-destructive"
                              : "text-white/55"
                          }`}
                        >
                          {item.time}
                        </span>
                      </div>
                      <p className="mt-1 text-[0.8125rem] leading-[1.45] text-white/70">
                        {item.text}
                      </p>
                    </li>
                  ))}
                </ol>

                <button
                  type="button"
                  onClick={() => switchMode("with")}
                  className="relative mt-4 inline-flex min-h-[2.75rem] w-full items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.08] px-4 text-[0.8125rem] font-medium text-white transition-colors active:scale-[0.98]"
                >
                  <span>Compare with NuvaLuxe (1m 48s)</span>
                  <ArrowRight aria-hidden="true" size={14} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Direct Sales Conversion CTA Bar (Mobile) */}
          <div className="rounded-[1.25rem] border border-border bg-card p-4">
            <a
              href={ctaHref}
              className="group inline-flex min-h-[3.125rem] w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-center text-[0.9375rem] font-medium leading-tight text-accent-foreground shadow-[0_14px_34px_-16px_rgba(201,162,39,0.7)] transition-all active:scale-[0.98]"
            >
              <span>{ctaText}</span>
              <ArrowRight
                aria-hidden="true"
                size={16}
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[0.6875rem] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Check
                  aria-hidden="true"
                  size={11}
                  className="text-accent"
                  strokeWidth={2.5}
                />
                Free audit
              </span>
              <span className="inline-flex items-center gap-1">
                <Check
                  aria-hidden="true"
                  size={11}
                  className="text-accent"
                  strokeWidth={2.5}
                />
                No obligation
              </span>
              <span className="inline-flex items-center gap-1">
                <Check
                  aria-hidden="true"
                  size={11}
                  className="text-accent"
                  strokeWidth={2.5}
                />
                Live in days
              </span>
            </div>
          </div>
        </div>

        {/* ============================================================
            DESKTOP EXPERIENCE (lg+): Interactive Step Rail + Live Thread
           ============================================================ */}
        <AnimatePresence mode="wait" initial={false}>
          {mode === "with" ? (
            <motion.div
              key="desktop-with"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease }}
              className="mt-12 hidden items-stretch gap-8 lg:grid lg:grid-cols-12"
            >
              {/* Desktop: Interactive Step Selector */}
              <div
                role="tablist"
                aria-label="8:47 PM workflow steps"
                aria-orientation="vertical"
                className="flex flex-col gap-2.5 lg:col-span-5"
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
                      onClick={() => goToStep(i)}
                      onKeyDown={(e) => handleKeyDown(e, i)}
                      className={`group relative flex w-full items-start gap-4 rounded-[1.125rem] border p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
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
                        className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-[0.75rem] font-medium tabular-nums transition-colors duration-300 ${
                          isActive
                            ? "bg-foreground text-background"
                            : isDone
                              ? "bg-accent/20 text-foreground"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {isDone ? (
                          <Check size={13} strokeWidth={2.5} />
                        ) : (
                          `0${i + 1}`
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={`text-[length:var(--text-body)] font-medium leading-tight tracking-[-0.015em] ${
                              isActive
                                ? "text-foreground"
                                : "text-foreground/75 group-hover:text-foreground"
                            }`}
                          >
                            {step.title}
                          </p>
                          <span className="shrink-0 text-[0.7rem] font-medium tabular-nums text-muted-foreground">
                            {step.time}
                          </span>
                        </div>
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.p
                              initial={
                                reduce ? false : { opacity: 0, height: 0 }
                              }
                              animate={{ opacity: 1, height: "auto" }}
                              exit={
                                reduce ? undefined : { opacity: 0, height: 0 }
                              }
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

              {/* Desktop Dark Obsidian Product Stage */}
              <div className="relative flex flex-col overflow-hidden rounded-[1.75rem] border border-foreground/10 bg-deep p-9 text-white shadow-[0_32px_90px_-28px_rgba(13,13,12,0.45)] lg:col-span-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/18 blur-[90px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-white/[0.04] blur-[80px]"
                />

                {/* Stage Top Chrome */}
                <div className="relative flex items-center justify-between gap-4 border-b border-white/10 pb-4">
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
                      <p className="truncate text-[length:var(--text-small)] font-medium text-white">
                        NuvaLuxe Pipeline
                      </p>
                      <p className="truncate text-[0.7rem] text-white/55">
                        Illustrative SMS &amp; CRM thread
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1">
                    <span className="relative flex size-1.5 shrink-0" aria-hidden="true">
                      {playing && !reduce && (
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-80" />
                      )}
                      <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                    </span>
                    <span className="text-[0.7rem] font-medium tabular-nums whitespace-nowrap text-white/85">
                      {current.time} · {current.badge}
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
                        transition={{
                          duration: AUTO_INTERVAL_MS / 1000,
                          ease: "linear",
                        }}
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
                  className="relative flex flex-1 flex-col justify-between gap-5"
                >
                  <div className="flex flex-col gap-3 pt-6">
                    {/* Step 0: Inquiry */}
                    <motion.div
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease }}
                      className="max-w-[85%] shrink-0 self-start rounded-[1.125rem] rounded-tl-sm border border-white/10 bg-white/[0.08] px-4 py-3"
                    >
                      <p className="text-[length:var(--text-small)] leading-[1.5] text-white/95">
                        Hi, we’d like an estimate for replacing our main HVAC
                        unit on Oakridge Dr. Free sometime this week?
                      </p>
                      <p className="mt-1.5 text-[0.6875rem] tabular-nums text-white/45">
                        Homeowner · 8:47 PM
                      </p>
                    </motion.div>

                    {/* Step 1+: Instant AI Reply */}
                    <AnimatePresence>
                      {active >= 1 && (
                        <motion.div
                          key="msg-reply"
                          initial={
                            reduce
                              ? false
                              : { opacity: 0, y: 14, scale: 0.98 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={reduce ? undefined : { opacity: 0, y: 6 }}
                          transition={{ duration: 0.45, ease }}
                          className="max-w-[88%] shrink-0 self-end rounded-[1.125rem] rounded-tr-sm border border-accent/25 bg-accent/16 px-4 py-3"
                        >
                          <p className="text-[length:var(--text-small)] leading-[1.5] text-white">
                            Received — thanks for reaching out. We can certainly
                            help with Oakridge Dr. To confirm your best tech, is
                            this a full replacement or repair, and how urgent is
                            it?
                          </p>
                          <p className="mt-1.5 text-right text-[0.6875rem] tabular-nums text-accent">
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
                          <div className="max-w-[80%] self-start rounded-[1.125rem] rounded-tl-sm border border-white/10 bg-white/[0.08] px-4 py-3">
                            <p className="text-[length:var(--text-small)] leading-[1.5] text-white/95">
                              Full replacement — unit is 15 years old and
                              struggling in the heat. Hoping for this week.
                            </p>
                            <p className="mt-1.5 text-[0.6875rem] tabular-nums text-white/45">
                              Homeowner · 8:48 PM
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-2 pt-1">
                            {[
                              "Address valid",
                              "Full replacement",
                              "High urgency",
                            ].map((chip) => (
                              <span
                                key={chip}
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 text-[0.7rem] text-white/80"
                              >
                                <Check
                                  aria-hidden="true"
                                  size={11}
                                  className="text-accent"
                                  strokeWidth={2.5}
                                />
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
                          className="max-w-[88%] shrink-0 self-end rounded-[1.125rem] rounded-tr-sm border border-white/12 bg-white/[0.09] px-4 py-3"
                        >
                          <p className="text-[length:var(--text-small)] text-white/90">
                            Available consultation openings:
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            <span className="rounded-full border border-accent bg-accent px-3 py-1 text-[0.75rem] font-medium text-accent-foreground">
                              Thu · 10:30 AM ✓
                            </span>
                            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.75rem] text-white/60">
                              Fri · 2:00 PM
                            </span>
                          </div>
                          <p className="mt-2 text-right text-[0.6875rem] tabular-nums text-white/50">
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
                          initial={
                            reduce
                              ? false
                              : { opacity: 0, y: 18, scale: 0.96 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={reduce ? undefined : { opacity: 0, y: 8 }}
                          transition={{ duration: 0.55, ease }}
                          className="relative mt-2 shrink-0 overflow-hidden rounded-[1.25rem] border border-accent/60 bg-gradient-to-br from-accent/22 via-[#181713] to-[#11110f] p-5 shadow-[0_0_0_1px_rgba(201,162,39,0.28),0_20px_60px_-20px_rgba(201,162,39,0.45)]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-3.5">
                              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                                <CalendarCheck2 aria-hidden="true" size={20} />
                              </span>
                              <div>
                                <p className="text-[0.7rem] font-medium uppercase tracking-[0.08em] text-accent">
                                  Appointment confirmed
                                </p>
                                <p className="mt-0.5 font-heading text-[1.5rem] font-medium leading-none tracking-[-0.03em] text-white">
                                  Thursday, 10:30 AM
                                </p>
                              </div>
                            </div>
                            <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[0.75rem] tabular-nums text-white/90">
                              Total time: 1m 48s
                            </span>
                          </div>
                          <p className="mt-4 border-t border-white/10 pt-3 text-[length:var(--text-small)] leading-[1.45] text-white/75">
                            CRM deal created, SMS reminder scheduled for
                            Wednesday 10:30 AM, and your team notified with full
                            transcript.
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
                            active === 0 || active === 2
                              ? "self-end"
                              : "self-start"
                          }`}
                        >
                          <span className="size-1.5 animate-pulse rounded-full bg-accent/80" />
                          <span className="size-1.5 animate-pulse rounded-full bg-accent/65 [animation-delay:150ms]" />
                          <span className="size-1.5 animate-pulse rounded-full bg-accent/50 [animation-delay:300ms]" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Desktop Progress + Footer Action */}
                  <div className="relative mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      {STEPS.map((s, idx) => (
                        <span
                          key={s.id}
                          className={`h-1 rounded-full transition-all duration-300 ${
                            idx === active
                              ? "w-7 bg-accent"
                              : idx < active
                                ? "w-2.5 bg-accent/55"
                                : "w-2.5 bg-white/20"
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
            </motion.div>
          ) : (
            <motion.div
              key="desktop-without"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease }}
              className="mt-12 hidden items-stretch gap-8 lg:grid lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between rounded-[1.5rem] border border-border bg-card p-8 lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-destructive/30 bg-destructive/10 px-3 py-1 text-[0.75rem] font-medium text-foreground">
                    <AlertCircle
                      aria-hidden="true"
                      size={13}
                      className="text-destructive"
                    />
                    Without instant follow-up
                  </span>
                  <h3 className="mt-5 font-heading text-[length:var(--text-h2)] font-medium leading-[1.1] tracking-[-0.03em] text-foreground">
                    A slow morning reply hands the job to someone else.
                  </h3>
                  <p className="mt-4 text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                    The homeowner wasn’t shopping on price — they simply booked
                    the first business that answered while you were off the
                    clock.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6">
                  <div>
                    <p className="font-heading text-[2rem] font-medium leading-none tracking-[-0.04em] tabular-nums text-foreground">
                      11h 28m
                    </p>
                    <p className="mt-1.5 text-[0.75rem] text-muted-foreground">
                      Time to first reply
                    </p>
                  </div>
                  <div>
                    <p className="font-heading text-[2rem] font-medium leading-none tracking-[-0.04em] tabular-nums text-foreground">
                      $0
                    </p>
                    <p className="mt-1.5 text-[0.75rem] text-muted-foreground">
                      Won from this inquiry
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-destructive/25 bg-deep p-9 text-white shadow-[0_32px_90px_-28px_rgba(13,13,12,0.45)] lg:col-span-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-destructive/14 blur-[90px]"
                />
                <ol className="relative space-y-5 border-l border-white/12 pl-6">
                  {WITHOUT_TIMELINE.map((item) => (
                    <li key={`desktop-${item.id}`} className="relative">
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[29px] top-1.5 size-2.5 rounded-full ${
                          item.tone === "lost"
                            ? "bg-destructive"
                            : item.tone === "warn"
                              ? "bg-accent/70"
                              : "bg-white/40"
                        }`}
                      />
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <p className="text-[length:var(--text-body)] font-medium text-white">
                            {item.label}
                          </p>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[0.6875rem] font-medium ${
                              item.tone === "lost"
                                ? "border-destructive/40 bg-destructive/15 text-destructive"
                                : "border-white/12 bg-white/[0.05] text-white/65"
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <span className="text-[0.75rem] font-medium tabular-nums text-white/55">
                          {item.time}
                        </span>
                      </div>
                      <p className="mt-1.5 max-w-[36rem] text-[length:var(--text-small)] leading-[1.55] text-white/70">
                        {item.text}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="relative mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => switchMode("with")}
                    className="inline-flex items-center gap-2 text-[length:var(--text-small)] font-medium text-white/80 transition-colors hover:text-white"
                  >
                    <span>See the 1m 48s NuvaLuxe flow</span>
                    <ArrowRight aria-hidden="true" size={14} />
                  </button>
                  <a
                    href={ctaHref}
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[length:var(--text-small)] font-medium text-accent-foreground transition-all hover:-translate-y-0.5 hover:brightness-105"
                  >
                    <span>{ctaText}</span>
                    <ArrowRight aria-hidden="true" size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
