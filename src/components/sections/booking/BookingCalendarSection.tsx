import { useMemo, useRef, useState, type FormEvent } from "react";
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
  ShieldCheck,
  Sparkle,
  Video,
} from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";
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

type AuditDeliverable = {
  title: string;
  meta: string;
  done?: boolean;
};

type AuditStep = {
  step: string;
  title: string;
  detail: string;
};

type TeamAvatar = {
  imageSrc?: string;
  imageAlt?: string;
  initials: string;
};

type RequiredField = "name" | "phone" | "email" | "appointment_date" | "appointment_time";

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
  statusOnline?: string;
  responseLabel?: string;
  responseValue?: string;
  deliverables?: AuditDeliverable[];
  processSteps?: AuditStep[];
  avatars?: TeamAvatar[];
  nameLabel?: string;
  phoneLabel?: string;
  emailLabel?: string;
  companyLabel?: string;
  messageLabel?: string;
  placeholders?: {
    name?: string;
    phone?: string;
    email?: string;
    company?: string;
    message?: string;
  };
  submitText?: string;
  sendingText?: string;
  successText?: string;
  errorText?: string;
  reassurance?: string;
  ariaLabel?: string;
  className?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEFAULT_DELIVERABLES: AuditDeliverable[] = [
  { title: "Website conversion review", meta: "Included", done: true },
  { title: "After-hours reply test", meta: "Included", done: true },
  { title: "CRM & booking roadmap", meta: "Included", done: true },
];

const DEFAULT_PROCESS_STEPS: AuditStep[] = [
  { step: "01", title: "Lock your slot", detail: "Instant request receipt" },
  { step: "02", title: "Focused audit", detail: "Pinpoint every lead leak" },
  { step: "03", title: "Keep the roadmap", detail: "Zero pressure to buy" },
];

const formatList = (items: string[]) =>
  items.length <= 1
    ? (items[0] ?? "")
    : items.length === 2
      ? `${items[0]} and ${items[1]}`
      : `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;

export default function BookingCalendarSection({
  label = "Free Audit & Direct Booking",
  title = "Stop losing tonight’s leads.",
  mutedTitle = "Book your free audit.",
  description = "Most leads book with the first business that replies. Pick a session and time to uncover where inquiries slip through — and walk away with a clear booking roadmap you keep free.",
  hostEmail = CALENDAR_HOST_EMAIL,
  hostName = "Chris Montiel",
  topics = BOOKING_TOPICS,
  googleCalendarUrl,
  googleMeetUrl,
  statusOnline = "Audit desk open",
  responseLabel = "Review turnaround",
  responseValue = "< 2 hrs",
  deliverables = DEFAULT_DELIVERABLES,
  processSteps = DEFAULT_PROCESS_STEPS,
  avatars = [],
  nameLabel = "Full name",
  phoneLabel = "Phone number",
  emailLabel = "Work email",
  companyLabel = "Business name",
  messageLabel = "Website URL & biggest bottleneck",
  placeholders,
  submitText = "Reserve My Free Audit & Time Slot",
  sendingText = "Locking in your audit slot...",
  successText = "Audit Slot Requested — Check Your Email",
  errorText = "Not sent — please try again",
  reassurance = "Zero obligation · No long-term contracts · Practical roadmap you keep",
  ariaLabel,
  className = "",
}: BookingCalendarSectionProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const formRef = useRef<HTMLFormElement>(null);

  const businessDays = useMemo(() => getUpcomingBusinessDays(5), []);
  const minDate = useMemo(() => getTodayDateInputValue(), []);
  const timezone = useMemo(() => getLocalTimezoneLabel(), []);

  const [selectedTopicId, setSelectedTopicId] = useState<string>(topics[0]?.id ?? "audit");
  const [selectedDate, setSelectedDate] = useState<string>(businessDays[0]?.id ?? minDate);
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS[1] ?? TIME_SLOTS[0]);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  const [copied, setCopied] = useState(false);
  const [validationError, setValidationError] = useState("");
  const [invalidFields, setInvalidFields] = useState<Partial<Record<RequiredField, boolean>>>({});
  const [confirmedSlot, setConfirmedSlot] = useState<{
    sessionTitle: string;
    date: string;
    time: string;
    name: string;
    email: string;
  } | null>(null);

  const activeTopic = useMemo(
    () => topics.find((t) => t.id === selectedTopicId) ?? topics[0],
    [selectedTopicId, topics],
  );

  const durationMinutes = useMemo(
    () => parseDurationMinutes(activeTopic?.duration ?? "20 min", 20),
    [activeTopic],
  );

  const form = useSiteForm<Record<string, string>>((fields) => {
    setConfirmedSlot({
      sessionTitle: String(fields.session_type ?? activeTopic?.title ?? "Free Digital Presence Audit"),
      date: String(fields.appointment_date ?? selectedDate).trim(),
      time: String(fields.appointment_time ?? selectedTime).trim(),
      name: String(fields.name ?? fullName).trim(),
      email: String(fields.email ?? guestEmail).trim(),
    });
  });

  const calendarHref = useMemo(() => {
    const customCalendar = googleCalendarUrl?.trim();
    if (customCalendar) return customCalendar;

    const detailLines = [
      activeTopic?.description ?? "Free Digital Presence Audit with NuvaLuxe Collective.",
      "",
      `Host: ${hostName} (${hostEmail})`,
    ];
    if (fullName.trim()) detailLines.push(`Name: ${fullName.trim()}`);
    if (phone.trim()) detailLines.push(`Phone: ${phone.trim()}`);
    if (guestEmail.trim()) detailLines.push(`Email: ${guestEmail.trim()}`);
    if (company.trim()) detailLines.push(`Business: ${company.trim()}`);
    if (message.trim()) detailLines.push(`Website / Bottleneck: ${message.trim()}`);

    return buildGoogleCalendarEventUrl({
      title: `${activeTopic?.title ?? "Free Digital Presence Audit"} — NuvaLuxe Collective`,
      date: selectedDate,
      time: selectedTime,
      durationMinutes,
      details: detailLines.join("\n"),
      hostEmail,
      attendeeEmail: guestEmail.trim() || undefined,
      meetUrl: googleMeetUrl,
    });
  }, [
    activeTopic,
    company,
    durationMinutes,
    fullName,
    googleCalendarUrl,
    googleMeetUrl,
    guestEmail,
    hostEmail,
    hostName,
    message,
    phone,
    selectedDate,
    selectedTime,
  ]);

  const confirmedCalendarUrl = useMemo(() => {
    if (!confirmedSlot) return calendarHref;
    return buildGoogleCalendarEventUrl({
      title: `${confirmedSlot.sessionTitle} — NuvaLuxe Collective`,
      date: confirmedSlot.date,
      time: confirmedSlot.time,
      durationMinutes,
      details: `Confirmed request via nuvaluxecollective.com.

Host: ${hostName} (${hostEmail})${
        confirmedSlot.name ? `
Name: ${confirmedSlot.name}` : ""
      }${confirmedSlot.email ? `
Email: ${confirmedSlot.email}` : ""}`,
      hostEmail,
      attendeeEmail: confirmedSlot.email || undefined,
      meetUrl: googleMeetUrl,
    });
  }, [calendarHref, confirmedSlot, durationMinutes, googleMeetUrl, hostEmail, hostName]);

  const detailsComplete =
    fullName.trim().length > 0 &&
    phone.replace(/\D/g, "").length >= 7 &&
    EMAIL_PATTERN.test(guestEmail.trim());

  const completedSteps =
    (activeTopic ? 1 : 0) + (selectedDate ? 1 : 0) + (selectedTime ? 1 : 0) + (detailsComplete ? 1 : 0);

  const clearFieldError = (field: RequiredField) => {
    if (!invalidFields[field] && !validationError) return;
    setInvalidFields((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setValidationError("");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(hostEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const formEl = event.currentTarget;
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = guestEmail.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, "");
    const today = getTodayDateInputValue();

    const nextInvalid: Partial<Record<RequiredField, boolean>> = {};
    const missing: string[] = [];
    const malformed: string[] = [];

    if (!trimmedName) {
      nextInvalid.name = true;
      missing.push(nameLabel);
    }
    if (!trimmedPhone) {
      nextInvalid.phone = true;
      missing.push(phoneLabel);
    } else if (phoneDigits.length < 7) {
      nextInvalid.phone = true;
      malformed.push(phoneLabel);
    }
    if (!trimmedEmail) {
      nextInvalid.email = true;
      missing.push(emailLabel);
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextInvalid.email = true;
      malformed.push(emailLabel);
    }
    if (!selectedDate) {
      nextInvalid.appointment_date = true;
      missing.push("appointment date");
    } else if (selectedDate < today) {
      nextInvalid.appointment_date = true;
      malformed.push("appointment date (today or later)");
    }
    if (!selectedTime) {
      nextInvalid.appointment_time = true;
      missing.push("appointment time");
    }

    if (missing.length > 0 || malformed.length > 0) {
      event.preventDefault();
      setInvalidFields(nextInvalid);
      const parts: string[] = [];
      if (missing.length > 0) parts.push(`Please enter your ${formatList(missing)}`);
      if (malformed.length > 0) parts.push(`provide a valid ${formatList(malformed)}`);
      setValidationError(
        parts.length === 2
          ? `${parts[0]} and ${parts[1]} to lock in your audit.`
          : missing.length > 0
            ? `${parts[0]} to lock in your audit.`
            : `Please ${parts[0]}.`,
      );
      const firstKey = (["name", "phone", "email", "appointment_date", "appointment_time"] as RequiredField[]).find(
        (k) => nextInvalid[k],
      );
      const target = firstKey ? formEl.elements.namedItem(firstKey) : null;
      if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
        window.setTimeout(() => target.focus(), reduce ? 0 : 180);
      }
      return;
    }

    setInvalidFields({});
    setValidationError("");
    form.onSubmit(event);
  };

  const inputClass = (invalid?: boolean) =>
    `h-11 w-full rounded-lg border bg-background px-3.5 text-[length:var(--text-body)] font-normal text-foreground placeholder:text-muted-foreground transition-colors focus:outline-none ${
      invalid
        ? "border-destructive focus:border-destructive"
        : "border-border focus:border-foreground/45"
    }`;

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: base * 0.9, ease, delay },
  });

  const cleanMeetUrl = googleMeetUrl?.trim();

  return (
    <section
      aria-label={ariaLabel ?? "Book your Free Digital Presence Audit"}
      className={`relative border-t border-border/70 bg-background py-[var(--section-space)] text-foreground ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header — Direct Booking 2-Column Layout */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-end lg:gap-12">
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

        {/* Unified Interactive Booking + Audit Form Grid */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="mt-[clamp(2rem,4vw,3.5rem)] grid items-stretch gap-[var(--gap)] lg:grid-cols-12"
        >
          {form.honeypot}
          <input type="hidden" name="session_type" value={activeTopic?.title ?? "Free Digital Presence Audit"} />
          <input type="hidden" name="session_duration" value={activeTopic?.duration ?? "20 min"} />
          <input type="hidden" name="appointment_date" value={selectedDate} />
          <input type="hidden" name="appointment_time" value={selectedTime} />
          <input type="hidden" name="timezone" value={timezone} />

          {/* Left Card: Guided 4-Step Scheduler + Business Inquiry Fields */}
          <motion.div
            {...rise(0.08)}
            className="kit-card flex flex-col justify-between gap-7 p-5 sm:p-8 lg:col-span-7"
          >
            {/* 1. Session Type */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                  1. Choose your diagnostic
                </p>
                <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[length:0.6875rem] font-medium text-foreground">
                  Complimentary
                </span>
              </div>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {topics.map((topic, idx) => {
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
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[length:0.6875rem] font-medium tabular-nums ${
                              isActive
                                ? "bg-accent text-accent-foreground"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {topic.duration}
                          </span>
                          {idx === 0 && (
                            <span className="text-[length:0.625rem] font-medium uppercase tracking-[0.05em] text-muted-foreground">
                              Best start
                            </span>
                          )}
                        </div>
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
                  <span className="sr-only">Pick a specific date</span>
                  <input
                    type="date"
                    min={minDate}
                    value={selectedDate}
                    aria-invalid={invalidFields.appointment_date || undefined}
                    onChange={(e) => {
                      if (e.target.value) {
                        setSelectedDate(e.target.value);
                        clearFieldError("appointment_date");
                      }
                    }}
                    aria-label="Pick a specific date"
                    className={`rounded-md border bg-background px-2.5 py-1 text-[length:var(--text-label)] tabular-nums text-foreground [color-scheme:light] focus:outline-none ${
                      invalidFields.appointment_date
                        ? "border-destructive focus:border-destructive"
                        : "border-border focus:border-foreground/40"
                    }`}
                  />
                </label>
              </div>

              <div className="mt-3 grid grid-cols-5 gap-1.5 sm:gap-2">
                {businessDays.map((day) => {
                  const isActive = selectedDate === day.id;
                  return (
                    <button
                      key={day.id}
                      type="button"
                      onClick={() => {
                        setSelectedDate(day.id);
                        clearFieldError("appointment_date");
                      }}
                      aria-pressed={isActive}
                      className={`flex flex-col items-center justify-center rounded-[var(--radius)] border px-1.5 py-2.5 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-3 sm:py-3 ${
                        isActive
                          ? "border-foreground bg-foreground text-background"
                          : "border-border bg-background/70 text-foreground hover:border-foreground/30 hover:bg-background"
                      }`}
                    >
                      <span
                        className={`text-[length:0.625rem] font-medium uppercase tracking-[0.05em] sm:text-[length:0.6875rem] ${
                          isActive ? "text-background/75" : "text-muted-foreground"
                        }`}
                      >
                        {day.dayShort}
                      </span>
                      <span className="mt-1 text-[length:0.75rem] font-medium tabular-nums sm:text-[length:var(--text-small)]">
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
                  3. Lock in a time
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
                      onClick={() => {
                        setSelectedTime(slot);
                        clearFieldError("appointment_time");
                      }}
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

            {/* 4. Business Inquiry Details (from Free Audit section) */}
            <div className="flex flex-col gap-4 border-t border-border/80 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                  4. Where should we send your roadmap &amp; invite?
                </p>
                <span className="text-[length:0.6875rem] text-muted-foreground">
                  <span className="text-accent">*</span> Required
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-[length:var(--text-small)] text-muted-foreground">
                  <span>
                    {nameLabel} <span aria-hidden="true" className="text-accent">*</span>
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    aria-required="true"
                    aria-invalid={invalidFields.name || undefined}
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      clearFieldError("name");
                    }}
                    placeholder={placeholders?.name ?? "Jordan Hayes"}
                    className={inputClass(invalidFields.name)}
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-[length:var(--text-small)] text-muted-foreground">
                  <span>
                    {phoneLabel} <span aria-hidden="true" className="text-accent">*</span>
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    aria-required="true"
                    aria-invalid={invalidFields.phone || undefined}
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearFieldError("phone");
                    }}
                    placeholder={placeholders?.phone ?? ""}
                    className={inputClass(invalidFields.phone)}
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-[length:var(--text-small)] text-muted-foreground">
                  <span>
                    {emailLabel} <span aria-hidden="true" className="text-accent">*</span>
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    aria-required="true"
                    aria-invalid={invalidFields.email || undefined}
                    autoComplete="email"
                    value={guestEmail}
                    onChange={(e) => {
                      setGuestEmail(e.target.value);
                      clearFieldError("email");
                    }}
                    placeholder={placeholders?.email ?? ""}
                    className={inputClass(invalidFields.email)}
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-[length:var(--text-small)] text-muted-foreground">
                  <span>{companyLabel}</span>
                  <input
                    type="text"
                    name="company"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={placeholders?.company ?? "Northstar Properties"}
                    className={inputClass()}
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5 text-[length:var(--text-small)] text-muted-foreground">
                <span>{messageLabel}</span>
                <textarea
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={placeholders?.message ?? "https://yourbusiness.com — tell us where inquiries slow down"}
                  className="min-h-24 w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-[length:var(--text-body)] font-normal text-foreground placeholder:text-muted-foreground transition-colors focus:border-foreground/45 focus:outline-none"
                />
              </label>

              {validationError && (
                <p
                  role="alert"
                  className="rounded-lg border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-[length:var(--text-small)] text-foreground"
                >
                  {validationError}
                </p>
              )}
            </div>
          </motion.div>

          {/* Right Card: Obsidian Google Calendar + Free Audit Deliverables Stage */}
          <motion.div
            {...rise(0.14)}
            className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-[var(--radius-card)] border border-foreground/10 bg-deep p-5 text-white shadow-[0_32px_90px_-28px_rgba(13,13,12,0.45)] sm:p-8 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-accent/20 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 size-56 rounded-full bg-white/[0.04] blur-[80px]"
            />

            <div className="relative flex flex-col gap-5">
              {/* Top Live Audit Desk Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex size-2 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[length:var(--text-small)] font-medium text-white">{statusOnline}</p>
                    <p className="text-[length:0.6875rem] text-white/55 tabular-nums">
                      {responseLabel}: <span className="text-white/85">{responseValue}</span>
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/12 px-3 py-1 text-[length:0.7rem] font-medium text-accent">
                  <Video aria-hidden="true" size={12} />
                  <span>Google Meet</span>
                </span>
              </div>

              {/* Momentum Progress Bar */}
              <div>
                <div className="flex items-center justify-between text-[length:0.7rem] font-medium">
                  <span className="uppercase tracking-[0.07em] text-white/55">Reservation progress</span>
                  <span className={`tabular-nums ${completedSteps === 4 ? "text-accent" : "text-white/80"}`}>
                    {completedSteps === 4 ? "Ready to lock in" : `${completedSteps} of 4 steps`}
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1.5" aria-hidden="true">
                  {[0, 1, 2, 3].map((stepIndex) => (
                    <span
                      key={stepIndex}
                      className={`h-1 rounded-full transition-colors duration-300 ${
                        stepIndex < completedSteps ? "bg-accent" : "bg-white/12"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Selected Session Overview */}
              <div>
                <p className="text-[length:var(--text-label)] uppercase tracking-[0.08em] text-accent">
                  Selected session · Complimentary
                </p>
                <h3 className="mt-1.5 font-heading text-[length:var(--text-h2)] font-medium leading-[1.12] tracking-[-0.03em] text-white">
                  {activeTopic?.title}
                </h3>
                <p className="mt-2 text-[length:var(--text-small)] leading-[1.5] text-white/70">
                  {activeTopic?.description}
                </p>
              </div>

              {/* Summary Details */}
              <dl className="space-y-3 border-y border-white/10 py-4 text-[length:var(--text-small)]">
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
                      {copied ? (
                        <Check aria-hidden="true" size={12} className="text-accent" />
                      ) : (
                        <Copy aria-hidden="true" size={11} />
                      )}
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

              {/* What's Included (Audit Deliverables) */}
              <div className="rounded-[var(--radius)] border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center justify-between gap-2 pb-2.5">
                  <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.07em] text-white/75">
                    What you walk away with
                  </p>
                  <span className="text-[length:0.6875rem] font-medium text-accent">Free · Yours to keep</span>
                </div>
                <ul className="divide-y divide-white/10">
                  {deliverables.map((item) => (
                    <li key={item.title} className="flex items-center justify-between gap-3 py-2">
                      <span className="flex min-w-0 items-center gap-2 text-[length:var(--text-small)] text-white/90">
                        <Check aria-hidden="true" size={13} className="shrink-0 text-accent" strokeWidth={2.5} />
                        <span className="[overflow-wrap:anywhere]">{item.title}</span>
                      </span>
                      <span className="shrink-0 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.08] px-2 py-0.5 text-[length:0.6875rem] font-medium text-white/85">
                        {item.meta}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3-Step Audit Process */}
              <div className="grid grid-cols-3 gap-2">
                {processSteps.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2.5"
                  >
                    <p className="text-[length:0.625rem] font-medium tabular-nums text-accent">{item.step}</p>
                    <p className="mt-1 text-[length:0.75rem] font-medium leading-tight text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[length:0.65rem] leading-snug text-white/55">{item.detail}</p>
                  </div>
                ))}
              </div>

              {/* Human Host & Team Authority Strip */}
              {avatars.length > 0 && (
                <div className="flex items-center gap-3 pt-1">
                  <div className="flex shrink-0">
                    {avatars.map((avatar, index) => (
                      <div
                        key={`${avatar.initials}-${index}`}
                        className="-ml-2 flex size-8 items-center justify-center overflow-hidden rounded-full border-2 border-deep bg-white text-black first:ml-0"
                      >
                        {avatar.imageSrc ? (
                          <Media
                            src={avatar.imageSrc}
                            alt={avatar.imageAlt ?? ""}
                            loading="lazy"
                            decoding="async"
                            className="size-full object-cover saturate-[0.9]"
                          />
                        ) : (
                          <span className="text-[length:0.6875rem] font-medium leading-none">
                            {avatar.initials}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                  <p className="text-[length:var(--text-label)] leading-[1.35] text-white/75">
                    Led personally by <span className="font-medium text-white">{hostName}</span> &amp; the NuvaLuxe team
                  </p>
                </div>
              )}
            </div>

            {/* Action Area: Confirmed State + Primary Submit + Direct Google Calendar */}
            <div className="relative flex flex-col gap-3 pt-2">
              {form.sent && confirmedSlot && (
                <div
                  role="status"
                  className="flex flex-col gap-2.5 rounded-[var(--radius)] border border-accent/45 bg-accent/12 p-3.5 text-[length:var(--text-small)] text-white"
                >
                  <p className="leading-[1.45]">
                    Reserved for{" "}
                    <span className="font-medium tabular-nums text-accent">
                      {formatDisplayDate(confirmedSlot.date)} at {confirmedSlot.time}
                    </span>{" "}
                    ({timezone}). Add it to Google Calendar to attach Google Meet.
                  </p>
                  <a
                    href={confirmedCalendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[length:var(--text-label)] font-medium text-deep transition-opacity hover:opacity-90"
                  >
                    <CalendarCheck2 size={14} aria-hidden="true" />
                    <span>Add to Google Calendar</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              )}

              {validationError && (
                <p
                  role="alert"
                  className="rounded-lg border border-destructive/50 bg-destructive/15 px-3 py-2 text-[length:var(--text-label)] text-white"
                >
                  {validationError}
                </p>
              )}

              <button
                type="submit"
                disabled={form.sent || form.sending}
                aria-live="polite"
                className="group inline-flex min-h-[3.2rem] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-accent px-6 text-[length:var(--text-small)] font-medium text-accent-foreground transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-default disabled:opacity-90"
              >
                <CalendarCheck2 aria-hidden="true" size={16} />
                <span>
                  {form.sent
                    ? successText
                    : form.sending
                      ? sendingText
                      : form.failed
                        ? errorText
                        : submitText}
                </span>
                {!form.sent && !form.sending && (
                  <ArrowRight
                    aria-hidden="true"
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                )}
              </button>

              <a
                href={calendarHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[2.75rem] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 text-[length:var(--text-label)] font-medium text-white transition-colors hover:border-white/40 hover:bg-white/12"
              >
                <Calendar aria-hidden="true" size={13} className="text-accent" />
                <span>Or open pre-filled Google Calendar invite</span>
                <ExternalLink
                  aria-hidden="true"
                  size={12}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>

              {cleanMeetUrl && (
                <a
                  href={cleanMeetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[2.5rem] w-full items-center justify-center gap-2 rounded-full text-[length:var(--text-label)] font-medium text-white/80 transition-colors hover:text-white"
                >
                  <Video aria-hidden="true" size={14} className="text-accent" />
                  <span>Join Google Meet Room</span>
                </a>
              )}

              {reassurance && (
                <p className="mt-0.5 flex items-center justify-center gap-1.5 text-center text-[length:0.7rem] text-white/65">
                  <ShieldCheck size={13} aria-hidden="true" className="shrink-0 text-accent" />
                  <span>{reassurance}</span>
                </p>
              )}
            </div>
          </motion.div>
        </form>
      </div>
    </section>
  );
}
