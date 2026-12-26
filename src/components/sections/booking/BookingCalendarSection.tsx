import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  CalendarCheck2,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  Sparkle,
  Video,
} from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";
import {
  BOOKING_TOPICS,
  TIME_SLOTS,
  getLocalTimezoneLabel,
  getUpcomingBusinessDays,
  type BookingTopic,
} from "@/components/chat/chatKnowledge";
import {
  CALENDAR_HOST_EMAIL,
  buildGoogleCalendarEventUrl,
  formatDisplayDate,
  getTodayDateInputValue,
  parseDurationMinutes,
} from "@/utils/googleCalendar";

type BookingCalendarSectionProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  hostEmail?: string;
  hostName?: string;
  topics?: BookingTopic[];
  googleCalendarUrl?: string;
  googleMeetUrl?: string;
  fallbackCtaText?: string;
  fallbackCtaHref?: string;
  ariaLabel?: string;
  className?: string;
};

export default function BookingCalendarSection({
  label = "Direct Booking",
  title = "Pick a time and book",
  mutedTitle = "on Google Calendar.",
  description = "Choose a session, date, and time to open a pre-filled Google Calendar invite with Chris invited and Google Meet ready to attach.",
  hostEmail = CALENDAR_HOST_EMAIL,
  hostName = "Chris Montiel",
  topics = BOOKING_TOPICS,
  googleCalendarUrl,
  googleMeetUrl,
  fallbackCtaText = "Prefer to send details first? Request the free audit",
  fallbackCtaHref = "#contact",
  ariaLabel,
  className = "",
}: BookingCalendarSectionProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  const businessDays = useMemo(() => getUpcomingBusinessDays(5), []);
  const minDate = useMemo(() => getTodayDateInputValue(), []);
  const timezone = useMemo(() => getLocalTimezoneLabel(), []);

  const [selectedTopicId, setSelectedTopicId] = useState<string>(topics[0]?.id ?? "audit");
  const [selectedDate, setSelectedDate] = useState<string>(businessDays[0]?.id ?? minDate);
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS[1] ?? TIME_SLOTS[0]);
  const [guestEmail, setGuestEmail] = useState("");
  const [copied, setCopied] = useState(false);

  const activeTopic = useMemo(
    () => topics.find((t) => t.id === selectedTopicId) ?? topics[0],
    [selectedTopicId, topics],
  );

  const durationMinutes = useMemo(
    () => parseDurationMinutes(activeTopic?.duration ?? "30 min", 30),
    [activeTopic],
  );

  const calendarHref = useMemo(() => {
    const customCalendar = googleCalendarUrl?.trim();
    if (customCalendar) return customCalendar;

    return buildGoogleCalendarEventUrl({
      title: `${activeTopic?.title ?? "Discovery Call"} — NuvaLuxe Collective`,
      date: selectedDate,
      time: selectedTime,
      durationMinutes,
      details: `${activeTopic?.description ?? "Scheduled consultation with NuvaLuxe Collective."}

Host: ${hostName} (${hostEmail})${
        guestEmail.trim() ? `
Guest: ${guestEmail.trim()}` : ""
      }`,
      hostEmail,
      attendeeEmail: guestEmail.trim() || undefined,
      meetUrl: googleMeetUrl,
    });
  }, [
    activeTopic,
    durationMinutes,
    googleCalendarUrl,
    googleMeetUrl,
    guestEmail,
    hostEmail,
    hostName,
    selectedDate,
    selectedTime,
  ]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(hostEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: base * 0.9, ease, delay },
  });

  const cleanMeetUrl = googleMeetUrl?.trim();

  return (
    <section
      aria-label={ariaLabel ?? "Book a Google Calendar appointment"}
      className={`relative border-t border-border/70 bg-background py-[var(--section-space)] text-foreground ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-12">
          <div className="min-w-0 max-w-[44rem]">
            {label && (
              <motion.div
                {...rise(0)}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-foreground/85"
              >
                <Sparkle aria-hidden="true" size={11} className="text-accent" fill="currentColor" />
                <p className="text-[length:var(--text-label)] font-medium leading-none">{label}</p>
              </motion.div>
            )}

            <MutedAccentTitle
              as="h2"
              text={title}
              muted={mutedTitle}
              className="mt-5 text-[length:var(--text-h1)] font-medium leading-[1.04] tracking-[-0.045em]"
            />
          </div>

          <motion.p
            {...rise(0.1)}
            className="min-w-0 text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground"
          >
            {description}
          </motion.p>
        </div>

        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid items-stretch gap-[var(--gap)] lg:grid-cols-12">
          {/* Interactive Scheduler Controls */}
          <motion.div
            {...rise(0.08)}
            className="kit-card flex flex-col justify-between gap-7 p-6 sm:p-8 lg:col-span-7"
          >
            {/* 1. Session Type */}
            <div>
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                1. Choose session
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {topics.map((topic) => {
                  const isActive = topic.id === activeTopic?.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setSelectedTopicId(topic.id)}
                      aria-pressed={isActive}
                      className={`group flex h-full flex-col justify-between rounded-[var(--radius)] border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isActive
                          ? "border-foreground bg-background shadow-[0_14px_34px_-22px_rgba(13,13,12,0.22)]"
                          : "border-border bg-background/60 hover:border-foreground/25 hover:bg-background"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[length:0.6875rem] font-medium tabular-nums ${
                            isActive
                              ? "bg-accent text-accent-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {topic.duration}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isActive
                              ? "border-foreground bg-foreground text-background"
                              : "border-border bg-transparent"
                          }`}
                        >
                          {isActive && <Check size={11} strokeWidth={2.75} />}
                        </span>
                      </div>
                      <div className="mt-3.5">
                        <p className="text-[length:var(--text-small)] font-medium leading-[1.3] text-foreground">
                          {topic.title}
                        </p>
                        <p className="mt-1.5 text-[length:var(--text-label)] leading-[1.45] text-muted-foreground">
                          {topic.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Date Selection */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                  2. Select date
                </p>
                <label className="inline-flex cursor-pointer items-center gap-1.5 text-[length:var(--text-label)] text-muted-foreground">
                  <Calendar aria-hidden="true" size={12} className="text-accent" />
                  <span className="sr-only">Choose another date</span>
                  <input
                    type="date"
                    min={minDate}
                    value={selectedDate}
                    onChange={(e) => {
                      if (e.target.value) setSelectedDate(e.target.value);
                    }}
                    aria-label="Pick a specific date"
                    className="rounded-md border border-border bg-background px-2.5 py-1 text-[length:var(--text-label)] tabular-nums text-foreground [color-scheme:light] focus:border-foreground/40 focus:outline-none"
                  />
                </label>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
                {businessDays.map((day) => {
                  const isActive = selectedDate === day.id;
                  return (
                    <button
                      key={day.id}
                      type="button"
                      onClick={() => setSelectedDate(day.id)}
                      aria-pressed={isActive}
                      className={`flex flex-col items-center justify-center rounded-[var(--radius)] border px-3 py-3 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isActive
                          ? "border-foreground bg-foreground text-background"
                          : "border-border bg-background/70 text-foreground hover:border-foreground/30 hover:bg-background"
                      }`}
                    >
                      <span
                        className={`text-[length:0.6875rem] font-medium uppercase tracking-[0.05em] ${
                          isActive ? "text-background/75" : "text-muted-foreground"
                        }`}
                      >
                        {day.dayShort}
                      </span>
                      <span className="mt-1 text-[length:var(--text-small)] font-medium tabular-nums">
                        {day.dateShort}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Time Selection */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                  3. Select time
                </p>
                <p className="flex items-center gap-1.5 text-[length:var(--text-label)] text-muted-foreground">
                  <Clock aria-hidden="true" size={12} className="shrink-0 text-accent" />
                  <span>{timezone}</span>
                </p>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {TIME_SLOTS.map((slot) => {
                  const isActive = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      aria-pressed={isActive}
                      className={`flex h-11 items-center justify-center rounded-full border text-[length:var(--text-small)] font-medium tabular-nums transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isActive
                          ? "border-foreground bg-foreground text-background"
                          : "border-border bg-background/70 text-foreground hover:border-foreground/30 hover:bg-background"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Optional Guest Email */}
            <label className="flex flex-col gap-2 text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] text-muted-foreground">
              <span>4. Your email (optional — added to invite)</span>
              <input
                type="email"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                autoComplete="email"
                placeholder=""
                className="h-11 w-full rounded-lg border border-border bg-background px-3.5 text-[length:var(--text-body)] font-normal normal-case tracking-normal text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none"
              />
            </label>
          </motion.div>

          {/* Obsidian Google Calendar + Meet Summary Stage */}
          <motion.div
            {...rise(0.14)}
            className="relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-foreground/10 bg-deep p-6 text-white shadow-[0_32px_90px_-28px_rgba(13,13,12,0.45)] sm:p-8 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-accent/20 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 size-56 rounded-full bg-white/[0.04] blur-[80px]"
            />

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="inline-flex items-center gap-2 text-[length:var(--text-small)] font-medium text-white">
                  <span className="flex size-8 items-center justify-center rounded-full bg-accent/18 text-accent">
                    <CalendarCheck2 aria-hidden="true" size={16} />
                  </span>
                  <span>Google Calendar</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/12 px-3 py-1 text-[length:0.7rem] font-medium text-accent">
                  <Video aria-hidden="true" size={12} />
                  <span>Google Meet</span>
                </span>
              </div>

              <div className="mt-6">
                <p className="text-[length:var(--text-label)] uppercase tracking-[0.08em] text-white/55">
                  Selected session
                </p>
                <h3 className="mt-2 font-heading text-[length:var(--text-h2)] font-medium leading-[1.15] tracking-[-0.03em] text-white">
                  {activeTopic?.title}
                </h3>
                <p className="mt-2 text-[length:var(--text-small)] leading-[1.55] text-white/70">
                  {activeTopic?.description}
                </p>
              </div>

              <dl className="mt-6 space-y-3 border-y border-white/10 py-5 text-[length:var(--text-small)]">
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-white/60">
                    <Calendar aria-hidden="true" size={14} className="shrink-0 text-accent" />
                    <span>Date &amp; time</span>
                  </dt>
                  <dd className="text-right font-medium tabular-nums text-white">
                    {formatDisplayDate(selectedDate)}
                    <span className="block text-[length:var(--text-label)] font-normal text-white/65">
                      {selectedTime} · {activeTopic?.duration}
                    </span>
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-white/60">
                    <Mail aria-hidden="true" size={14} className="shrink-0 text-accent" />
                    <span>Host calendar</span>
                  </dt>
                  <dd className="flex items-center gap-2 text-right font-medium text-white">
                    <span className="[overflow-wrap:anywhere]">{hostEmail}</span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={copied ? "Email copied" : `Copy ${hostEmail}`}
                      className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 transition-colors hover:border-white/35 hover:text-white"
                    >
                      {copied ? <Check aria-hidden="true" size={12} className="text-accent" /> : <Copy aria-hidden="true" size={11} />}
                    </button>
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-white/60">
                    <Video aria-hidden="true" size={14} className="shrink-0 text-accent" />
                    <span>Video link</span>
                  </dt>
                  <dd className="text-right font-medium text-white">
                    {cleanMeetUrl ? (
                      <a
                        href={cleanMeetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-accent underline-offset-4 hover:underline"
                      >
                        <span>Open Google Meet</span>
                        <ExternalLink aria-hidden="true" size={12} />
                      </a>
                    ) : (
                      <span>Google Meet via Calendar</span>
                    )}
                  </dd>
                </div>
              </dl>

              {!cleanMeetUrl && (
                <p className="mt-4 rounded-[var(--radius)] border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[length:var(--text-label)] leading-[1.5] text-white/70">
                  Clicking below opens Google Calendar pre-filled with <span className="text-white">{hostEmail}</span> invited. Click{" "}
                  <span className="text-white">“Add Google Meet video conferencing”</span> inside Calendar to generate your live meeting link.
                </p>
              )}
            </div>

            <div className="relative mt-7 flex flex-col gap-3">
              <a
                href={calendarHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[3.1rem] w-full items-center justify-center gap-2.5 rounded-full bg-accent px-6 text-[length:var(--text-small)] font-medium text-accent-foreground transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
              >
                <CalendarCheck2 aria-hidden="true" size={16} />
                <span>Book on Google Calendar</span>
                <ExternalLink
                  aria-hidden="true"
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>

              {cleanMeetUrl && (
                <a
                  href={cleanMeetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[2.85rem] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 text-[length:var(--text-small)] font-medium text-white transition-colors hover:border-white/40 hover:bg-white/12"
                >
                  <Video aria-hidden="true" size={15} />
                  <span>Join Google Meet Room</span>
                </a>
              )}

              <a
                href={fallbackCtaHref}
                className="mt-1 inline-flex items-center justify-center gap-1.5 text-center text-[length:var(--text-label)] text-white/65 transition-colors hover:text-white"
              >
                <span>{fallbackCtaText}</span>
                <ArrowRight aria-hidden="true" size={12} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
