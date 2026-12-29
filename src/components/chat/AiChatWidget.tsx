import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CalendarCheck2,
  Check,
  Clock,
  MessageSquareText,
  RotateCcw,
  Sparkle,
  X,
} from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";
import {
  BOOKING_TOPICS,
  STARTER_PROMPTS,
  TIME_SLOTS,
  generateAssistantReply,
  getLocalTimezoneLabel,
  getUpcomingBusinessDays,
  type ChatAction,
} from "./chatKnowledge";

type AiChatWidgetProps = {
  brand?: string;
  logoSrc?: string;
};

type WidgetTab = "chat" | "book";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  text: string;
  actions?: ChatAction[];
  time: string;
};

type BookingDetails = {
  topicTitle: string;
  duration: string;
  dayLabel: string;
  slot: string;
  name: string;
  email: string;
};

const formatNow = () =>
  new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

const createInitialMessage = (brand: string): ChatMessage => ({
  id: "welcome",
  role: "assistant",
  text: `Welcome to ${brand}. Ask anything about our websites, AI follow-up systems, plans, or CRM integrations — or book a time right here.`,
  actions: [{ label: "Book an appointment", kind: "book", topicId: "audit" }],
  time: formatNow(),
});

export default function AiChatWidget({
  brand = "NuvaLuxe Collective",
  logoSrc,
}: AiChatWidgetProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<WidgetTab>("chat");
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createInitialMessage(brand)]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const days = useMemo(() => getUpcomingBusinessDays(5), []);
  const timezone = useMemo(() => getLocalTimezoneLabel(), []);
  const [bookingStep, setBookingStep] = useState<1 | 2 | 3>(1);
  const [topicId, setTopicId] = useState<string>(BOOKING_TOPICS[0].id);
  const [dayId, setDayId] = useState<string>(days[0]?.id ?? "");
  const [slot, setSlot] = useState<string>(TIME_SLOTS[1]);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingDetails | null>(null);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);
  const msgCounterRef = useRef(0);

  const nextId = (prefix: string) => {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  };

  const selectedTopic = BOOKING_TOPICS.find((t) => t.id === topicId) ?? BOOKING_TOPICS[0];
  const selectedDay = days.find((d) => d.id === dayId) ?? days[0];

  const bookingForm = useSiteForm<Record<string, string>>((fields) => {
    const details: BookingDetails = {
      topicTitle: selectedTopic.title,
      duration: selectedTopic.duration,
      dayLabel: selectedDay?.fullLabel ?? dayId,
      slot,
      name: (fields.name || "").trim() || "Guest",
      email: (fields.email || "").trim(),
    };
    setConfirmedBooking(details);
    setMessages((prev) => [
      ...prev,
      {
        id: nextId("booked"),
        role: "assistant",
        text: `Your request for ${details.topicTitle} (${details.duration}) on ${details.dayLabel} at ${details.slot} has been received. We'll follow up shortly with confirmation details.`,
        time: formatNow(),
      },
    ]);
  });

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open || tab !== "chat") return;
    const node = scrollRef.current;
    if (node) {
      node.scrollTo({ top: node.scrollHeight, behavior: reduce ? "auto" : "smooth" });
    }
  }, [messages, typing, open, tab, reduce]);

  const sendPrompt = (rawText: string) => {
    const text = rawText.trim();
    if (!text || typing) return;

    const userMsg: ChatMessage = {
      id: nextId("user"),
      role: "user",
      text,
      time: formatNow(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    const reply = generateAssistantReply(text);

    if (reduce) {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("ai"),
          role: "assistant",
          text: reply.text,
          actions: reply.actions,
          time: formatNow(),
        },
      ]);
      return;
    }

    setTyping(true);
    timerRef.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("ai"),
          role: "assistant",
          text: reply.text,
          actions: reply.actions,
          time: formatNow(),
        },
      ]);
    }, 520);
  };

  const handleChatSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendPrompt(input);
  };

  const handleAction = (action: ChatAction) => {
    if (action.kind === "book") {
      if (action.topicId) setTopicId(action.topicId);
      setConfirmedBooking(null);
      setBookingStep(action.topicId ? 2 : 1);
      setTab("book");
      return;
    }
    if (action.kind === "prompt") {
      sendPrompt(action.prompt);
      return;
    }
    setOpen(false);
    const target = document.querySelector(action.href);
    if (target) {
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };

  const resetConversation = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setTyping(false);
    setInput("");
    setMessages([createInitialMessage(brand)]);
    setTab("chat");
  };

  const showStarterChips = messages.length === 1 && !typing;

  return (
    <div className="fixed bottom-[calc(5.2rem+env(safe-area-inset-bottom))] right-3 z-[60] flex flex-col items-end gap-3 lg:bottom-6 lg:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            key="nuvaluxe-chat-panel"
            id="nuvaluxe-chat-panel"
            role="dialog"
            aria-modal="false"
            aria-label={`${brand} AI assistant and appointment booking`}
            initial={reduce ? false : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: base * 0.55, ease }}
            className="flex h-[min(calc(100svh-9.75rem-env(safe-area-inset-bottom)),37rem)] w-[min(calc(100vw-1.5rem),24.5rem)] origin-bottom-right flex-col overflow-hidden rounded-[1.5rem] border border-border bg-background text-foreground shadow-[0_32px_90px_-28px_rgba(13,13,12,0.45)] lg:h-[min(calc(100svh-6.25rem),37rem)] lg:w-[min(calc(100vw-2rem),24.5rem)]"
          >
            {/* Obsidian Header */}
            <div className="relative shrink-0 overflow-hidden bg-deep px-5 pb-3.5 pt-4 text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-accent/25 blur-3xl"
              />
              <div className="relative flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  {logoSrc ? (
                    <img
                      src={logoSrc}
                      alt={`${brand} logo`}
                      draggable={false}
                      className="size-9 shrink-0 rounded-[0.65rem] bg-black object-contain ring-1 ring-white/15"
                    />
                  ) : (
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-[0.65rem] bg-accent text-accent-foreground">
                      <Sparkle aria-hidden="true" size={16} fill="currentColor" />
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-heading text-[1rem] font-medium leading-tight tracking-[-0.02em] text-white">
                      NuvaLuxe Assistant
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[0.72rem] text-white/70">
                      <span className="relative flex size-1.5 shrink-0" aria-hidden="true">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:hidden" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                      </span>
                      <span className="truncate">AI Q&amp;A &amp; instant booking</span>
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  {tab === "chat" && messages.length > 1 && (
                    <button
                      type="button"
                      onClick={resetConversation}
                      aria-label="Reset conversation"
                      title="New conversation"
                      className="flex size-8 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <RotateCcw aria-hidden="true" size={14} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      launcherRef.current?.focus();
                    }}
                    aria-label="Close assistant"
                    className="flex size-8 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <X aria-hidden="true" size={16} />
                  </button>
                </div>
              </div>

              {/* Mode Switcher */}
              <div
                role="tablist"
                aria-label="Assistant mode"
                className="relative mt-4 grid grid-cols-2 gap-1 rounded-full border border-white/12 bg-white/[0.06] p-1"
              >
                {(
                  [
                    { id: "chat", label: "Ask a question", Icon: MessageSquareText },
                    { id: "book", label: "Book appointment", Icon: CalendarCheck2 },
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
                      className={`relative z-10 flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-[0.75rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        active ? "text-deep" : "text-white/75 hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="chat-mode-pill"
                          aria-hidden="true"
                          transition={{ duration: base * 0.45, ease }}
                          className="absolute inset-0 -z-10 rounded-full bg-background"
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
            {tab === "chat" ? (
              <>
                <div
                  ref={scrollRef}
                  data-lenis-prevent
                  role="log"
                  aria-live="polite"
                  className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-4 py-4"
                >
                  {messages.map((msg) => {
                    const isUser = msg.role === "user";
                    return (
                      <motion.div
                        key={msg.id}
                        initial={reduce ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease }}
                        className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                      >
                        <div
                          className={`max-w-[88%] whitespace-pre-line rounded-[1.125rem] px-3.5 py-2.5 text-[length:var(--text-small)] leading-[1.52] ${
                            isUser
                              ? "rounded-tr-sm bg-deep text-white"
                              : "rounded-tl-sm border border-border bg-card text-foreground"
                          }`}
                        >
                          {msg.text}
                        </div>

                        {!isUser && msg.actions && msg.actions.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {msg.actions.map((action) => (
                              <button
                                key={`${msg.id}-${action.label}`}
                                type="button"
                                onClick={() => handleAction(action)}
                                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[0.72rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                  action.kind === "book"
                                    ? "bg-accent text-accent-foreground hover:opacity-90"
                                    : "border border-border bg-background text-foreground/85 hover:border-foreground/30 hover:bg-card"
                                }`}
                              >
                                {action.kind === "book" && (
                                  <CalendarCheck2 aria-hidden="true" size={11} />
                                )}
                                <span>{action.label}</span>
                                {action.kind === "link" && (
                                  <ArrowRight aria-hidden="true" size={11} />
                                )}
                              </button>
                            ))}
                          </div>
                        )}

                        <span className="mt-1 px-1 text-[0.65rem] tabular-nums text-muted-foreground">
                          {msg.time}
                        </span>
                      </motion.div>
                    );
                  })}

                  {showStarterChips && (
                    <div className="mt-1 flex flex-col gap-2">
                      <p className="px-1 text-[0.68rem] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                        Quick questions
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {STARTER_PROMPTS.map((prompt) => (
                          <button
                            key={prompt}
                            type="button"
                            onClick={() =>
                              prompt === "Book an appointment"
                                ? setTab("book")
                                : sendPrompt(prompt)
                            }
                            className="rounded-full border border-border bg-background px-3 py-1.5 text-[0.74rem] text-foreground/85 transition-colors hover:border-foreground/30 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {typing && (
                    <div
                      aria-label="Assistant is typing"
                      className="flex w-fit items-center gap-1 rounded-[1.125rem] rounded-tl-sm border border-border bg-card px-4 py-3"
                    >
                      {[0, 1, 2].map((dot) => (
                        <motion.span
                          key={dot}
                          animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                          transition={{
                            duration: 0.9,
                            repeat: Infinity,
                            delay: dot * 0.16,
                          }}
                          className="size-1.5 rounded-full bg-foreground/60"
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Composer */}
                <form
                  onSubmit={handleChatSubmit}
                  className="shrink-0 border-t border-border bg-background px-3.5 py-3"
                >
                  <div className="flex items-center gap-2 rounded-full border border-border bg-card pl-4 pr-1.5 py-1.5 focus-within:border-foreground/35">
                    <label htmlFor="nuvaluxe-chat-input" className="sr-only">
                      Ask a question
                    </label>
                    <input
                      ref={inputRef}
                      id="nuvaluxe-chat-input"
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Ask a question or request a call…"
                      className="min-w-0 flex-1 bg-transparent text-[length:var(--text-small)] text-foreground placeholder:text-muted-foreground focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={!input.trim() || typing}
                      aria-label="Send message"
                      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ArrowUp aria-hidden="true" size={15} />
                    </button>
                  </div>
                </form>
              </>
            ) : (
              /* Appointment Booking Flow */
              <div data-lenis-prevent className="flex flex-1 flex-col overflow-y-auto px-5 py-4">
                {bookingForm.sent && confirmedBooking ? (
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="flex flex-1 flex-col justify-between gap-5"
                  >
                    <div className="relative overflow-hidden rounded-[1.25rem] border border-accent/55 bg-deep p-5 text-white shadow-[0_20px_50px_-20px_rgba(201,162,39,0.4)]">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-accent/25 blur-3xl"
                      />
                      <div className="relative flex items-center gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                          <Check aria-hidden="true" size={18} strokeWidth={2.5} />
                        </span>
                        <div>
                          <p className="text-[0.68rem] font-medium uppercase tracking-[0.08em] text-accent">
                            Request received
                          </p>
                          <p className="font-heading text-[1.15rem] font-medium leading-tight text-white">
                            {confirmedBooking.topicTitle}
                          </p>
                        </div>
                      </div>

                      <div className="relative mt-4 space-y-2 border-t border-white/12 pt-4 text-[length:var(--text-small)] text-white/80">
                        <p className="flex items-center justify-between gap-3">
                          <span className="text-white/55">Date</span>
                          <span className="font-medium text-white">{confirmedBooking.dayLabel}</span>
                        </p>
                        <p className="flex items-center justify-between gap-3">
                          <span className="text-white/55">Time</span>
                          <span className="font-medium tabular-nums text-white">
                            {confirmedBooking.slot} · {confirmedBooking.duration}
                          </span>
                        </p>
                        <p className="flex items-center justify-between gap-3">
                          <span className="text-white/55">Name</span>
                          <span className="truncate font-medium text-white">
                            {confirmedBooking.name}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="text-center text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                        We&apos;ll send confirmation details to{" "}
                        <span className="font-medium text-foreground">
                          {confirmedBooking.email || "your email"}
                        </span>{" "}
                        shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => setTab("chat")}
                        className="btn-primary w-full"
                      >
                        <span>Back to chat</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex flex-1 flex-col">
                    {/* Step indicator */}
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        {[1, 2, 3].map((step) => (
                          <span
                            key={step}
                            className={`h-1 rounded-full transition-all duration-300 ${
                              bookingStep === step
                                ? "w-6 bg-accent"
                                : bookingStep > step
                                  ? "w-2.5 bg-foreground"
                                  : "w-2.5 bg-border"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-[0.7rem] font-medium tabular-nums text-muted-foreground">
                        Step {bookingStep} of 3
                      </p>
                    </div>

                    {bookingStep === 1 && (
                      <div className="flex flex-1 flex-col justify-between gap-4">
                        <div>
                          <h3 className="font-heading text-[length:var(--text-h3)] font-medium tracking-[-0.025em] text-foreground">
                            What would you like to cover?
                          </h3>
                          <p className="mt-1 text-[length:var(--text-small)] text-muted-foreground">
                            Pick a session to check upcoming openings.
                          </p>

                          <div className="mt-4 flex flex-col gap-2.5">
                            {BOOKING_TOPICS.map((topic) => {
                              const active = topic.id === topicId;
                              return (
                                <button
                                  key={topic.id}
                                  type="button"
                                  onClick={() => setTopicId(topic.id)}
                                  className={`rounded-[1rem] border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                    active
                                      ? "border-foreground bg-card shadow-[0_10px_24px_-18px_rgba(13,13,12,0.3)]"
                                      : "border-border bg-background hover:border-foreground/25 hover:bg-card/60"
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <p className="text-[length:var(--text-small)] font-medium text-foreground">
                                      {topic.title}
                                    </p>
                                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[0.68rem] font-medium tabular-nums text-foreground/75">
                                      <Clock aria-hidden="true" size={10} />
                                      {topic.duration}
                                    </span>
                                  </div>
                                  <p className="mt-1 text-[0.78rem] leading-[1.45] text-muted-foreground">
                                    {topic.description}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setBookingStep(2)}
                          className="btn-primary w-full"
                        >
                          <span>Choose date &amp; time</span>
                          <ArrowRight aria-hidden="true" size={14} />
                        </button>
                      </div>
                    )}

                    {bookingStep === 2 && (
                      <div className="flex flex-1 flex-col justify-between gap-4">
                        <div>
                          <button
                            type="button"
                            onClick={() => setBookingStep(1)}
                            className="mb-2 inline-flex items-center gap-1 text-[0.75rem] font-medium text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <ArrowLeft aria-hidden="true" size={12} />
                            <span>{selectedTopic.title}</span>
                          </button>
                          <h3 className="font-heading text-[length:var(--text-h3)] font-medium tracking-[-0.025em] text-foreground">
                            Pick a day &amp; time
                          </h3>
                          <p className="mt-1 text-[0.75rem] text-muted-foreground">
                            Times shown in {timezone}.
                          </p>

                          <div className="mt-4 grid grid-cols-5 gap-1.5">
                            {days.map((day) => {
                              const active = day.id === dayId;
                              return (
                                <button
                                  key={day.id}
                                  type="button"
                                  onClick={() => setDayId(day.id)}
                                  className={`flex flex-col items-center rounded-[0.875rem] border py-2.5 px-1 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                    active
                                      ? "border-deep bg-deep text-white"
                                      : "border-border bg-card/70 text-foreground hover:border-foreground/30"
                                  }`}
                                >
                                  <span
                                    className={`text-[0.65rem] uppercase tracking-[0.04em] ${
                                      active ? "text-white/70" : "text-muted-foreground"
                                    }`}
                                  >
                                    {day.dayShort}
                                  </span>
                                  <span className="mt-0.5 text-[0.75rem] font-medium tabular-nums">
                                    {day.dateShort}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          <div className="mt-4 grid grid-cols-2 gap-2">
                            {TIME_SLOTS.map((time) => {
                              const active = time === slot;
                              return (
                                <button
                                  key={time}
                                  type="button"
                                  onClick={() => setSlot(time)}
                                  className={`rounded-full border px-3 py-2 text-[length:var(--text-small)] font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                    active
                                      ? "border-accent bg-accent text-accent-foreground"
                                      : "border-border bg-background text-foreground hover:border-foreground/30 hover:bg-card"
                                  }`}
                                >
                                  {time}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setBookingStep(3)}
                          className="btn-primary w-full"
                        >
                          <span>Continue with {slot}</span>
                          <ArrowRight aria-hidden="true" size={14} />
                        </button>
                      </div>
                    )}

                    {bookingStep === 3 && (
                      <form onSubmit={bookingForm.onSubmit} className="flex flex-1 flex-col gap-3">
                        {bookingForm.honeypot}
                        <input type="hidden" name="request_type" value="Appointment Booking" />
                        <input type="hidden" name="booking_topic" value={selectedTopic.title} />
                        <input type="hidden" name="duration" value={selectedTopic.duration} />
                        <input
                          type="hidden"
                          name="appointment_date"
                          value={selectedDay?.fullLabel ?? dayId}
                        />
                        <input type="hidden" name="appointment_time" value={slot} />
                        <input type="hidden" name="timezone" value={timezone} />

                        <div className="flex items-center justify-between gap-2 rounded-[0.875rem] border border-border bg-card px-3.5 py-2.5">
                          <div className="min-w-0">
                            <p className="truncate text-[0.78rem] font-medium text-foreground">
                              {selectedTopic.title}
                            </p>
                            <p className="text-[0.72rem] tabular-nums text-muted-foreground">
                              {selectedDay?.dayShort}, {selectedDay?.dateShort} · {slot} (
                              {selectedTopic.duration})
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setBookingStep(2)}
                            className="shrink-0 text-[0.72rem] font-medium text-foreground underline underline-offset-4 hover:opacity-75"
                          >
                            Change
                          </button>
                        </div>

                        <label className="flex flex-col gap-1 text-[0.75rem] text-muted-foreground">
                          Full name
                          <input
                            type="text"
                            name="name"
                            required
                            autoComplete="name"
                            placeholder="Jordan Hayes"
                            className="h-10 rounded-[0.75rem] border border-border bg-background px-3 text-[length:var(--text-small)] text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none"
                          />
                        </label>

                        <label className="flex flex-col gap-1 text-[0.75rem] text-muted-foreground">
                          Work email
                          <input
                            type="email"
                            name="email"
                            required
                            autoComplete="email"
                            placeholder=""
                            className="h-10 rounded-[0.75rem] border border-border bg-background px-3 text-[length:var(--text-small)] text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none"
                          />
                        </label>

                        <label className="flex flex-col gap-1 text-[0.75rem] text-muted-foreground">
                          Business &amp; website (optional)
                          <input
                            type="text"
                            name="company"
                            autoComplete="organization"
                            placeholder="Northstar Properties · website.com"
                            className="h-10 rounded-[0.75rem] border border-border bg-background px-3 text-[length:var(--text-small)] text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none"
                          />
                        </label>

                        <label className="flex flex-col gap-1 text-[0.75rem] text-muted-foreground">
                          Anything we should know? (optional)
                          <textarea
                            name="message"
                            rows={2}
                            placeholder="Goals, CRM, or biggest lead bottleneck"
                            className="resize-none rounded-[0.75rem] border border-border bg-background px-3 py-2 text-[length:var(--text-small)] text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none"
                          />
                        </label>

                        {bookingForm.failed && (
                          <div
                            role="alert"
                            className="rounded-[0.75rem] border border-destructive/40 bg-destructive/10 px-3 py-2 text-[0.75rem] text-foreground"
                          >
                            {bookingForm.error || "Could not send request. Please try again."}
                          </div>
                        )}

                        <div className="mt-auto pt-1">
                          <button
                            type="submit"
                            disabled={bookingForm.sending}
                            className="btn-primary w-full disabled:opacity-60"
                          >
                            <span>
                              {bookingForm.sending
                                ? "Sending request…"
                                : bookingForm.failed
                                  ? "Try again"
                                  : "Request appointment"}
                            </span>
                            {!bookingForm.sending && <ArrowRight aria-hidden="true" size={14} />}
                          </button>
                          <a
                            href="#contact"
                            onClick={() => setOpen(false)}
                            className="mt-2 block text-center text-[0.72rem] text-muted-foreground transition-colors hover:text-foreground"
                          >
                            Prefer the full Digital Presence Audit form?
                          </a>
                        </div>
                      </form>
                    )}
                  </div>
                )}
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Launcher Pill */}
      <motion.button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="nuvaluxe-chat-panel"
        aria-label={open ? `Close ${brand} assistant` : `Open ${brand} AI assistant`}
        whileHover={reduce ? undefined : { y: -2 }}
        whileTap={reduce ? undefined : { scale: 0.97 }}
        transition={{ duration: 0.25, ease }}
        className={`group flex items-center gap-2.5 rounded-full border border-white/15 bg-deep text-white shadow-[0_24px_60px_-18px_rgba(13,13,12,0.55)] transition-colors hover:border-accent/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
          open
            ? "size-11 justify-center p-0 lg:size-13"
            : "size-11 justify-center p-0 lg:h-13 lg:w-auto lg:pl-3.5 lg:pr-5"
        }`}
      >
        {open ? (
          <X aria-hidden="true" size={18} />
        ) : (
          <>
            <span className="relative flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground lg:size-8">
              <MessageSquareText aria-hidden="true" size={14} />
              <span
                aria-hidden="true"
                className="absolute -right-0.5 -top-0.5 flex size-2.5 items-center justify-center rounded-full bg-deep"
              >
                <span className="size-1.5 rounded-full bg-accent" />
              </span>
            </span>
            <span className="hidden flex-col items-start text-left lg:flex">
              <span className="text-[0.8125rem] font-medium leading-none tracking-[-0.01em] text-white">
                Ask NuvaLuxe
              </span>
              <span className="mt-1 text-[0.65rem] leading-none text-white/65">
                Q&amp;A · Book a call
              </span>
            </span>
          </>
        )}
      </motion.button>
    </div>
  );
}
