import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Accessibility,
  AlignLeft,
  ArrowRight,
  Contrast,
  Eye,
  Focus,
  Heading,
  Keyboard,
  Link2,
  Minus,
  MousePointer2,
  Pause,
  Plus,
  RotateCcw,
  ScanLine,
  Square,
  Type,
  Volume2,
  X,
} from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import {
  ACCESSIBILITY_PROFILES,
  CONTRAST_OPTIONS,
  CURSOR_OPTIONS,
  DEFAULT_A11Y_SETTINGS,
  LEADING_OPTIONS,
  SPACING_OPTIONS,
  TEXT_SCALE_STEPS,
  applyAccessibilitySettings,
  countActiveSettings,
  isProfileActive,
  loadAccessibilitySettings,
  saveAccessibilitySettings,
  type AccessibilityProfile,
  type AccessibilitySettings,
} from "./accessibilityConfig";

type AccessibilityWidgetProps = {
  brand?: string;
};

type PanelTab = "controls" | "statement";

const OPEN_EVENT = "nuvaluxe:open-accessibility";

export default function AccessibilityWidget({
  brand = "NuvaLuxe Collective",
}: AccessibilityWidgetProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<PanelTab>("controls");
  const [settings, setSettings] = useState<AccessibilitySettings>(() =>
    loadAccessibilitySettings(),
  );
  const [announcement, setAnnouncement] = useState("");
  const [guideY, setGuideY] = useState(() =>
    typeof window !== "undefined" ? Math.round(window.innerHeight * 0.44) : 320,
  );
  const [ttsSupported] = useState(
    () => typeof window !== "undefined" && "speechSynthesis" in window,
  );
  const [speaking, setSpeaking] = useState(false);
  const [clickToRead, setClickToRead] = useState(false);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const activeCount = countActiveSettings(settings);
  const textIndex = TEXT_SCALE_STEPS.indexOf(settings.textScale);

  const announce = useCallback((message: string) => {
    setAnnouncement("");
    window.setTimeout(() => setAnnouncement(message), 20);
  }, []);

  const updateSettings = useCallback(
    (patch: Partial<AccessibilitySettings>, message: string) => {
      setSettings((prev) => ({ ...prev, ...patch }));
      announce(message);
    },
    [announce],
  );

  // Sync settings to DOM and localStorage
  useEffect(() => {
    applyAccessibilitySettings(settings);
    saveAccessibilitySettings(settings);
  }, [settings]);

  // Stop speech when unmounting
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      document.documentElement.removeAttribute("data-a11y-tts-hover");
    };
  }, []);

  // Track click-to-read visual attribute
  useEffect(() => {
    const root = document.documentElement;
    if (clickToRead) root.setAttribute("data-a11y-tts-hover", "on");
    else root.removeAttribute("data-a11y-tts-hover");
  }, [clickToRead]);

  // Click-to-read handler for main content elements
  useEffect(() => {
    if (!clickToRead || !ttsSupported) return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || target.closest("[data-a11y-widget]")) return;
      const readable = target.closest(
        "p, h1, h2, h3, h4, h5, h6, li, blockquote, button, a, label",
      ) as HTMLElement | null;
      const text = (readable?.innerText || target.innerText || "").trim();
      if (!text) return;

      e.preventDefault();
      e.stopPropagation();
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.98;
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      setSpeaking(true);
      window.speechSynthesis.speak(utterance);
      announce("Reading selected text aloud.");
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [clickToRead, ttsSupported, announce]);

  // Reading guide pointer tracking
  useEffect(() => {
    if (!settings.readingGuide) return;
    const onMove = (e: MouseEvent) => {
      setGuideY(e.clientY);
    };
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) setGuideY(e.touches[0].clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onTouch);
    };
  }, [settings.readingGuide]);

  // Keyboard shortcut (Alt+A), Escape close, and #accessibility footer links
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === "a" || e.key === "A")) {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (!next) launcherRef.current?.focus();
          return next;
        });
        return;
      }
      if (e.key === "Escape" && open) {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };

    const onOpenEvent = (e: Event) => {
      const custom = e as CustomEvent<{ tab?: PanelTab }>;
      if (custom.detail?.tab) setTab(custom.detail.tab);
      setOpen(true);
    };

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.(
        'a[href="#accessibility"]',
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      e.preventDefault();
      setTab("statement");
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_EVENT, onOpenEvent);
    document.addEventListener("click", onAnchorClick, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_EVENT, onOpenEvent);
      document.removeEventListener("click", onAnchorClick, true);
    };
  }, [open]);

  // Focus the close button when opened for smooth keyboard accessibility
  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => closeRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  // Open automatically if arriving directly at #accessibility
  useEffect(() => {
    if (window.location.hash === "#accessibility") {
      setTab("statement");
      setOpen(true);
    }
  }, []);

  const stopSpeech = useCallback(() => {
    if (!ttsSupported) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setClickToRead(false);
    announce("Stopped reading aloud.");
  }, [ttsSupported, announce]);

  const toggleReadPage = () => {
    if (!ttsSupported) return;
    if (speaking) {
      stopSpeech();
      return;
    }
    const main = document.getElementById("main-content");
    const content = (main?.innerText || document.body.innerText || "").replace(/\s+/g, " ").trim();
    if (!content) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(content.slice(0, 6000));
    utterance.rate = 0.98;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
    announce("Reading page aloud.");
  };

  const applyProfile = (profile: AccessibilityProfile) => {
    if (isProfileActive(settings, profile)) {
      setSettings(DEFAULT_A11Y_SETTINGS);
      announce(`${profile.label} profile turned off. Settings reset.`);
      return;
    }
    setSettings({ ...DEFAULT_A11Y_SETTINGS, ...profile.patch });
    announce(`${profile.label} profile enabled.`);
  };

  const resetAll = () => {
    setSettings(DEFAULT_A11Y_SETTINGS);
    stopSpeech();
    announce("All accessibility settings reset to default.");
  };

  const stepText = (delta: number) => {
    const nextIdx = Math.max(0, Math.min(TEXT_SCALE_STEPS.length - 1, textIndex + delta));
    const nextScale = TEXT_SCALE_STEPS[nextIdx];
    updateSettings({ textScale: nextScale }, `Text size set to ${nextScale} percent.`);
  };

  const skipToMain = () => {
    const main = document.getElementById("main-content");
    setOpen(false);
    if (main) {
      main.focus({ preventScroll: false });
      main.scrollIntoView({ behavior: reduce || settings.pauseAnimations ? "auto" : "smooth" });
    }
  };

  const goToContact = () => {
    setOpen(false);
    const contact = document.getElementById("contact");
    if (contact) {
      contact.scrollIntoView({ behavior: reduce || settings.pauseAnimations ? "auto" : "smooth" });
    }
  };

  const disableMotion = Boolean(reduce || settings.pauseAnimations);

  return (
    <>
      {/* Live region for screen-reader feedback */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Reading Guide overlay */}
      {settings.readingGuide && (
        <div
          aria-hidden="true"
          data-a11y-widget="reading-guide"
          className="pointer-events-none fixed inset-0 z-[55]"
        >
          <div
            className="absolute inset-x-0 top-0 bg-black/32 transition-[height] duration-75"
            style={{ height: Math.max(0, guideY - 34) }}
          />
          <div
            className="absolute inset-x-0 h-[68px] border-y-2 border-accent shadow-[0_0_0_1px_rgba(0,0,0,0.2)] transition-[top] duration-75"
            style={{ top: Math.max(0, guideY - 34) }}
          />
          <div
            className="absolute inset-x-0 bottom-0 bg-black/32 transition-[top] duration-75"
            style={{ top: Math.max(0, guideY + 34) }}
          />
        </div>
      )}

      {/* Floating Launcher & Panel (pixel-sized so root text scaling never breaks controls) */}
      <div
        data-a11y-widget="root"
        className="fixed bottom-[calc(5.2rem+env(safe-area-inset-bottom))] left-[12px] z-[60] flex flex-col items-start gap-[12px] lg:bottom-[24px] lg:left-[24px]"
      >
        <AnimatePresence>
          {open && (
            <motion.section
              key="nuvaluxe-a11y-panel"
              id="nuvaluxe-a11y-panel"
              role="dialog"
              aria-modal="false"
              aria-label={`${brand} accessibility menu`}
              initial={disableMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={disableMotion ? undefined : { opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: base * 0.5, ease }}
              className="flex h-[min(calc(100svh-9.75rem-env(safe-area-inset-bottom)),620px)] w-[min(calc(100vw-1.5rem),396px)] origin-bottom-left flex-col overflow-hidden rounded-[24px] border border-border bg-background text-foreground shadow-[0_32px_90px_-28px_rgba(13,13,12,0.45)] lg:h-[min(calc(100svh-6.25rem),620px)] lg:w-[min(calc(100vw-2rem),396px)]"
            >
              {/* Obsidian Header */}
              <div className="relative shrink-0 overflow-hidden bg-deep px-[20px] pb-[14px] pt-[16px] text-white">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-[48px] -top-[48px] size-[160px] rounded-full bg-accent/25 blur-3xl"
                />
                <div className="relative flex items-center justify-between gap-[12px]">
                  <div className="flex min-w-0 items-center gap-[12px]">
                    <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[10px] bg-accent text-accent-foreground">
                      <Accessibility aria-hidden="true" size={20} strokeWidth={2.2} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-heading text-[16px] font-medium leading-tight tracking-[-0.02em] text-white">
                        Accessibility
                      </p>
                      <p className="mt-[2px] flex items-center gap-[6px] text-[11.5px] text-white/70">
                        <span>Press</span>
                        <kbd className="rounded-[4px] border border-white/25 bg-white/10 px-[5px] py-[1px] text-[10px] font-medium text-white">
                          Alt + A
                        </kbd>
                        <span>anytime</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-[4px]">
                    {activeCount > 0 && (
                      <button
                        type="button"
                        onClick={resetAll}
                        aria-label="Reset all accessibility settings"
                        title="Reset all"
                        className="flex size-[32px] items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <RotateCcw aria-hidden="true" size={14} />
                      </button>
                    )}
                    <button
                      ref={closeRef}
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        launcherRef.current?.focus();
                      }}
                      aria-label="Close accessibility menu"
                      className="flex size-[32px] items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <X aria-hidden="true" size={16} />
                    </button>
                  </div>
                </div>

                {/* Mode Switcher */}
                <div
                  role="tablist"
                  aria-label="Accessibility panel views"
                  className="relative mt-[14px] grid grid-cols-2 gap-[4px] rounded-full border border-white/12 bg-white/[0.06] p-[4px]"
                >
                  {(
                    [
                      { id: "controls", label: "Display & Tools", Icon: Eye },
                      { id: "statement", label: "Statement", Icon: Accessibility },
                    ] as const
                  ).map(({ id, label, Icon }) => {
                    const active = tab === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setTab(id)}
                        className={`relative z-10 flex items-center justify-center gap-[6px] rounded-full px-[12px] py-[6px] text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          active ? "text-foreground" : "text-white/75 hover:text-white"
                        }`}
                      >
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 -z-10 rounded-full border border-border bg-background"
                          />
                        )}
                        <Icon aria-hidden="true" size={13} />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Body */}
              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto px-[16px] py-[16px]"
              >
                {tab === "controls" ? (
                  <div className="flex flex-col gap-[18px]">
                    {/* Quick Skip Action */}
                    <button
                      type="button"
                      onClick={skipToMain}
                      className="flex w-full items-center justify-between gap-[10px] rounded-[12px] border border-border bg-card px-[14px] py-[10px] text-left text-[12.5px] font-medium text-foreground transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span className="flex items-center gap-[8px]">
                        <Keyboard aria-hidden="true" size={14} className="text-accent" />
                        <span>Skip to main content</span>
                      </span>
                      <ArrowRight aria-hidden="true" size={14} className="text-muted-foreground" />
                    </button>

                    {/* Profiles */}
                    <div>
                      <p className="mb-[8px] px-[2px] text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                        Quick Profiles
                      </p>
                      <div className="grid grid-cols-2 gap-[8px]">
                        {ACCESSIBILITY_PROFILES.map((profile) => {
                          const active = isProfileActive(settings, profile);
                          return (
                            <button
                              key={profile.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => applyProfile(profile)}
                              className={`flex flex-col items-start rounded-[14px] border p-[12px] text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                active
                                  ? "border-accent bg-accent text-accent-foreground"
                                  : "border-border bg-card/75 text-foreground hover:border-foreground/25 hover:bg-card"
                              }`}
                            >
                              <span className="text-[13px] font-medium leading-tight">
                                {profile.label}
                              </span>
                              <span
                                className={`mt-[4px] text-[11px] leading-[1.35] ${
                                  active ? "text-accent-foreground/80" : "text-muted-foreground"
                                }`}
                              >
                                {profile.summary}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Text-to-Speech */}
                    {ttsSupported && (
                      <div>
                        <p className="mb-[8px] px-[2px] text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                          Screen Reader Helper
                        </p>
                        <div className="grid grid-cols-2 gap-[8px]">
                          <button
                            type="button"
                            aria-pressed={speaking}
                            onClick={toggleReadPage}
                            className={`flex items-center justify-center gap-[6px] rounded-[12px] border px-[10px] py-[10px] text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                              speaking
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-card/75 text-foreground hover:border-foreground/25"
                            }`}
                          >
                            {speaking ? (
                              <Square aria-hidden="true" size={13} fill="currentColor" />
                            ) : (
                              <Volume2 aria-hidden="true" size={14} />
                            )}
                            <span>{speaking ? "Stop Reading" : "Read Page"}</span>
                          </button>
                          <button
                            type="button"
                            aria-pressed={clickToRead}
                            onClick={() => {
                              const next = !clickToRead;
                              if (!next && speaking) stopSpeech();
                              setClickToRead(next);
                              announce(
                                next
                                  ? "Click to read enabled. Click any paragraph or heading to hear it."
                                  : "Click to read disabled.",
                              );
                            }}
                            className={`flex items-center justify-center gap-[6px] rounded-[12px] border px-[10px] py-[10px] text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                              clickToRead
                                ? "border-accent bg-accent text-accent-foreground"
                                : "border-border bg-card/75 text-foreground hover:border-foreground/25"
                            }`}
                          >
                            <MousePointer2 aria-hidden="true" size={14} />
                            <span>Click to Read</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Text Size */}
                    <div>
                      <div className="mb-[8px] flex items-center justify-between px-[2px]">
                        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                          Text Size
                        </p>
                        <span className="text-[12px] font-medium tabular-nums text-foreground">
                          {settings.textScale}%
                        </span>
                      </div>
                      <div className="flex items-center gap-[8px] rounded-[14px] border border-border bg-card p-[8px]">
                        <button
                          type="button"
                          onClick={() => stepText(-1)}
                          disabled={textIndex <= 0}
                          aria-label="Decrease text size"
                          className="flex size-[36px] shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-foreground/30 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          <Minus aria-hidden="true" size={15} />
                        </button>
                        <div className="flex flex-1 items-center justify-center gap-[5px]">
                          {TEXT_SCALE_STEPS.map((step) => {
                            const active = settings.textScale === step;
                            return (
                              <button
                                key={step}
                                type="button"
                                aria-label={`Text size ${step}%`}
                                aria-pressed={active}
                                onClick={() =>
                                  updateSettings(
                                    { textScale: step },
                                    `Text size set to ${step} percent.`,
                                  )
                                }
                                className={`h-[8px] flex-1 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                  active ? "bg-accent" : "bg-foreground/20 hover:bg-foreground/40"
                                }`}
                              />
                            );
                          })}
                        </div>
                        <button
                          type="button"
                          onClick={() => stepText(1)}
                          disabled={textIndex >= TEXT_SCALE_STEPS.length - 1}
                          aria-label="Increase text size"
                          className="flex size-[36px] shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-foreground/30 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          <Plus aria-hidden="true" size={15} />
                        </button>
                      </div>
                    </div>

                    {/* Contrast & Color */}
                    <div>
                      <p className="mb-[8px] flex items-center gap-[6px] px-[2px] text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                        <Contrast aria-hidden="true" size={12} />
                        <span>Color &amp; Contrast</span>
                      </p>
                      <div className="grid grid-cols-3 gap-[6px]">
                        {CONTRAST_OPTIONS.map((opt) => {
                          const active = settings.contrast === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                updateSettings(
                                  { contrast: opt.id },
                                  `Contrast mode set to ${opt.label}.`,
                                )
                              }
                              className={`rounded-[10px] border px-[8px] py-[9px] text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                active
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border bg-card/75 text-foreground hover:border-foreground/25"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Line Height */}
                    <div>
                      <p className="mb-[8px] flex items-center gap-[6px] px-[2px] text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                        <AlignLeft aria-hidden="true" size={12} />
                        <span>Line Height</span>
                      </p>
                      <div className="grid grid-cols-3 gap-[6px]">
                        {LEADING_OPTIONS.map((opt) => {
                          const active = settings.leading === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                updateSettings(
                                  { leading: opt.id },
                                  `Line height set to ${opt.label}.`,
                                )
                              }
                              className={`rounded-[10px] border px-[8px] py-[8px] text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                active
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border bg-card/75 text-foreground hover:border-foreground/25"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Letter Spacing */}
                    <div>
                      <p className="mb-[8px] flex items-center gap-[6px] px-[2px] text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                        <Type aria-hidden="true" size={12} />
                        <span>Letter Spacing</span>
                      </p>
                      <div className="grid grid-cols-3 gap-[6px]">
                        {SPACING_OPTIONS.map((opt) => {
                          const active = settings.spacing === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                updateSettings(
                                  { spacing: opt.id },
                                  `Letter spacing set to ${opt.label}.`,
                                )
                              }
                              className={`rounded-[10px] border px-[8px] py-[8px] text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                active
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border bg-card/75 text-foreground hover:border-foreground/25"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Cursor Size */}
                    <div>
                      <p className="mb-[8px] flex items-center gap-[6px] px-[2px] text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                        <MousePointer2 aria-hidden="true" size={12} />
                        <span>Pointer Size</span>
                      </p>
                      <div className="grid grid-cols-3 gap-[6px]">
                        {CURSOR_OPTIONS.map((opt) => {
                          const active = settings.cursor === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                updateSettings(
                                  { cursor: opt.id },
                                  `Pointer size set to ${opt.label}.`,
                                )
                              }
                              className={`rounded-[10px] border px-[8px] py-[8px] text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                active
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border bg-card/75 text-foreground hover:border-foreground/25"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Individual Toggles */}
                    <div>
                      <p className="mb-[8px] px-[2px] text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                        Reading &amp; Navigation
                      </p>
                      <div className="grid grid-cols-2 gap-[8px]">
                        {[
                          {
                            key: "readableFont" as const,
                            label: "Readable Font",
                            Icon: Type,
                          },
                          {
                            key: "highlightLinks" as const,
                            label: "Underline Links",
                            Icon: Link2,
                          },
                          {
                            key: "highlightHeadings" as const,
                            label: "Outline Headings",
                            Icon: Heading,
                          },
                          {
                            key: "readingGuide" as const,
                            label: "Reading Guide",
                            Icon: ScanLine,
                          },
                          {
                            key: "enhancedFocus" as const,
                            label: "Strong Focus",
                            Icon: Focus,
                          },
                          {
                            key: "pauseAnimations" as const,
                            label: "Pause Motion",
                            Icon: Pause,
                          },
                        ].map(({ key, label, Icon }) => {
                          const active = settings[key];
                          return (
                            <button
                              key={key}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                updateSettings(
                                  { [key]: !active },
                                  `${label} ${!active ? "enabled" : "disabled"}.`,
                                )
                              }
                              className={`flex items-center gap-[8px] rounded-[12px] border px-[11px] py-[11px] text-left text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                active
                                  ? "border-accent bg-accent text-accent-foreground"
                                  : "border-border bg-card/75 text-foreground hover:border-foreground/25"
                              }`}
                            >
                              <Icon aria-hidden="true" size={14} className="shrink-0" />
                              <span className="truncate">{label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-[14px] text-[13px] leading-[1.6] text-foreground/90">
                    <div>
                      <h3 className="font-heading text-[18px] font-medium tracking-[-0.02em] text-foreground">
                        Accessibility Statement
                      </h3>
                      <p className="mt-[6px] text-muted-foreground">
                        {brand} is committed to making this website usable and welcoming for people
                        of all abilities, including visitors who rely on assistive technology or
                        visual display adjustments.
                      </p>
                    </div>

                    <div className="rounded-[14px] border border-border bg-card p-[14px]">
                      <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-foreground">
                        Standards &amp; Built-in Features
                      </p>
                      <ul className="mt-[8px] list-disc space-y-[5px] pl-[18px] text-[12.5px] text-muted-foreground">
                        <li>
                          Designed around WCAG 2.1 Level AA principles for contrast, focus
                          visibility, semantic landmarks, and keyboard operation.
                        </li>
                        <li>
                          Includes a skip-to-main-content link, adjustable text sizing (100%–150%),
                          high-contrast dark and light themes, grayscale and inverted color modes.
                        </li>
                        <li>
                          Supports wider line and letter spacing, high-legibility font mode,
                          underlined links, heading outlines, reading guide, large pointer, and
                          animation pause controls.
                        </li>
                        <li>
                          Provides built-in browser text-to-speech controls to read the page or
                          individual sections aloud.
                        </li>
                        <li>
                          Saves your preferences automatically in your browser so they stay active
                          while you browse.
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-[14px] border border-border bg-card p-[14px]">
                      <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-foreground">
                        Keyboard Shortcuts
                      </p>
                      <div className="mt-[8px] space-y-[6px] text-[12.5px] text-muted-foreground">
                        <p className="flex items-center justify-between gap-[8px]">
                          <span>Open or close this menu</span>
                          <kbd className="rounded-[5px] border border-border bg-background px-[6px] py-[2px] text-[11px] font-medium text-foreground">
                            Alt + A
                          </kbd>
                        </p>
                        <p className="flex items-center justify-between gap-[8px]">
                          <span>Close open dialog</span>
                          <kbd className="rounded-[5px] border border-border bg-background px-[6px] py-[2px] text-[11px] font-medium text-foreground">
                            Esc
                          </kbd>
                        </p>
                        <p className="flex items-center justify-between gap-[8px]">
                          <span>Jump past navigation</span>
                          <kbd className="rounded-[5px] border border-border bg-background px-[6px] py-[2px] text-[11px] font-medium text-foreground">
                            Tab (first)
                          </kbd>
                        </p>
                      </div>
                    </div>

                    <div className="rounded-[14px] border border-border bg-card p-[14px]">
                      <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-foreground">
                        Feedback &amp; Assistance
                      </p>
                      <p className="mt-[6px] text-[12.5px] text-muted-foreground">
                        If you run into any accessibility barrier on this site or need information
                        in an alternative format, please reach out through our contact form and let
                        us know the page and issue.
                      </p>
                      <button
                        type="button"
                        onClick={goToContact}
                        className="mt-[10px] inline-flex items-center gap-[6px] rounded-full bg-primary px-[14px] py-[8px] text-[12px] font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span>Go to contact form</span>
                        <ArrowRight aria-hidden="true" size={13} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex shrink-0 items-center justify-between gap-[10px] border-t border-border bg-card/60 px-[16px] py-[11px]">
                <button
                  type="button"
                  onClick={resetAll}
                  disabled={activeCount === 0 && !speaking && !clickToRead}
                  className="inline-flex items-center gap-[6px] rounded-full border border-border bg-background px-[12px] py-[7px] text-[12px] font-medium text-foreground transition-colors hover:border-foreground/30 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <RotateCcw aria-hidden="true" size={12} />
                  <span>Reset all{activeCount > 0 ? ` (${activeCount})` : ""}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTab((prev) => (prev === "controls" ? "statement" : "controls"))}
                  className="text-[12px] font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {tab === "controls" ? "Accessibility statement" : "Back to controls"}
                </button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Floating Accessibility Launcher */}
        <motion.button
          ref={launcherRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="nuvaluxe-a11y-panel"
          aria-label={
            open
              ? "Close accessibility menu"
              : activeCount > 0
                ? `Open accessibility menu (${activeCount} active adjustments)`
                : "Open accessibility menu"
          }
          whileHover={disableMotion ? undefined : { y: -2 }}
          whileTap={disableMotion ? undefined : { scale: 0.97 }}
          transition={{ duration: 0.25, ease }}
          className="relative flex size-[44px] items-center justify-center rounded-full border border-white/15 bg-deep text-white shadow-[0_24px_60px_-18px_rgba(13,13,12,0.55)] transition-colors hover:border-accent/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:size-[52px]"
        >
          {open ? (
            <X aria-hidden="true" size={18} />
          ) : (
            <span className="flex size-[30px] items-center justify-center rounded-full bg-accent text-accent-foreground lg:size-[34px]">
              <Accessibility aria-hidden="true" size={18} strokeWidth={2.2} />
            </span>
          )}
          {!open && activeCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute -right-[2px] -top-[2px] flex h-[18px] min-w-[18px] items-center justify-center rounded-full border border-deep bg-foreground px-[4px] text-[10px] font-semibold tabular-nums text-background"
            >
              {activeCount}
            </span>
          )}
        </motion.button>
      </div>
    </>
  );
}
