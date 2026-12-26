import { useMemo, useRef, useState, type FormEvent } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowRight, CalendarCheck2, ChevronDown, Clock, ExternalLink, ShieldCheck, Sparkle } from "lucide-react";
import FluidPanel from "@/components/kit/FluidPanel";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";
import { TIME_SLOTS, getLocalTimezoneLabel } from "@/components/chat/chatKnowledge";
import {
  CALENDAR_HOST_EMAIL,
  buildGoogleCalendarEventUrl,
  formatDisplayDate,
  getTodayDateInputValue,
} from "@/utils/googleCalendar";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactFluidFormProps = {
  tag?: string;
  title?: string;
  mutedTitle?: string;
  nameLabel?: string;
  phoneLabel?: string;
  emailLabel?: string;
  companyLabel?: string;
  appointmentDateLabel?: string;
  appointmentTimeLabel?: string;
  appointmentTimePlaceholder?: string;
  messageLabel?: string;
  placeholders?: { name?: string; phone?: string; email?: string; company?: string; message?: string };
  submitText?: string;
  reassurance?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  variant?: "reply" | "calendar" | "status";
  avatars?: Avatar[];
  note?: string;
  calendar?: Calendar;
  status?: Status;
  imageSrc?: string;
  imageAlt?: string;
  hostEmail?: string;
  googleMeetUrl?: string;
  ariaLabel?: string;
  className?: string;
};

const formatList = (items: string[]) =>
  items.length <= 1
    ? (items[0] ?? "")
    : items.length === 2
      ? `${items[0]} and ${items[1]}`
      : `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;

type RequiredField = "name" | "phone" | "email" | "appointment_date" | "appointment_time";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Avatar = { imageSrc?: string; imageAlt?: string; initials?: string };
type Calendar = { title?: string; days?: { label: string; date: string }[]; activeDay?: number; slots?: string[]; buttonText?: string; href?: string };
type Status = { online?: string; responseLabel?: string; responseValue?: string; queue?: { title: string; meta: string; done?: boolean }[] };

const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=160`;

const DEFAULT_AVATARS: Avatar[] = [
  { imageSrc: px(1181686), imageAlt: "Support teammate portrait", initials: "MV" },
  { imageSrc: px(2182970), imageAlt: "Support teammate portrait", initials: "MS" },
  { imageSrc: px(8790862), imageAlt: "Support teammate portrait", initials: "EM" },
];

const row = { hide: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } };
const pop = { hide: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } };

const ContactFluidForm = ({
  tag = "Contact",
  title = "Talk to a real person.",
  mutedTitle = "a real person.",
  nameLabel = "Name",
  phoneLabel = "Phone number",
  emailLabel = "Work email",
  companyLabel = "Company",
  appointmentDateLabel = "Appointment date",
  appointmentTimeLabel = "Appointment time",
  appointmentTimePlaceholder = "Select a time",
  messageLabel = "Message",
  placeholders,
  submitText = "Send message",
  reassurance,
  successText = "Message sent, thank you",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  variant = "reply",
  avatars = DEFAULT_AVATARS,
  note = "Replies in under 2 hours",
  calendar = {},
  status = {},
  imageSrc,
  imageAlt,
  hostEmail = CALENDAR_HOST_EMAIL,
  googleMeetUrl,
  ariaLabel,
  className,
}: ContactFluidFormProps) => {
  const mediaRef = useRef<HTMLDivElement>(null);
  const [confirmedSlot, setConfirmedSlot] = useState<{
    date: string;
    time: string;
    name?: string;
    email?: string;
  } | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const minDate = useMemo(() => getTodayDateInputValue(), []);
  const timezone = useMemo(() => getLocalTimezoneLabel(), []);
  const form = useSiteForm<Record<string, string>>((fields) => {
    const date = String(fields.appointment_date ?? "").trim();
    const time = String(fields.appointment_time ?? "").trim();
    const name = String(fields.name ?? "").trim();
    const email = String(fields.email ?? "").trim();
    if (date && time) {
      setConfirmedSlot({ date, time, name, email });
    }
  });
  const confirmedCalendarUrl = useMemo(() => {
    if (!confirmedSlot) return "";
    return buildGoogleCalendarEventUrl({
      title: "Free Digital Presence Audit — NuvaLuxe Collective",
      date: confirmedSlot.date,
      time: confirmedSlot.time,
      durationMinutes: 20,
      details: `Free Digital Presence Audit requested via nuvaluxecollective.com.${
        confirmedSlot.name ? `\n\nName: ${confirmedSlot.name}` : ""
      }${confirmedSlot.email ? `\nEmail: ${confirmedSlot.email}` : ""}`,
      hostEmail,
      attendeeEmail: confirmedSlot.email,
      meetUrl: googleMeetUrl,
    });
  }, [confirmedSlot, googleMeetUrl, hostEmail]);
  const [validationError, setValidationError] = useState("");
  const [invalidFields, setInvalidFields] = useState<Partial<Record<RequiredField, boolean>>>({});
  const reduce = Boolean(useReducedMotion());
  const mediaInView = useInView(mediaRef, { once: true, margin: "0px 0px -10% 0px" });
  const mediaReady = useImageReady(mediaRef, mediaInView);
  const { ease, base } = useKitMotion();
  const { scrollYProgress } = useScroll({ target: mediaRef, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: base, ease, delay },
  });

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const formEl = event.currentTarget;
    const data = new FormData(formEl);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const appointmentDate = String(data.get("appointment_date") ?? "").trim();
    const appointmentTime = String(data.get("appointment_time") ?? "").trim();
    const phoneDigits = phone.replace(/\D/g, "");
    const today = getTodayDateInputValue();

    const nextInvalid: Partial<Record<RequiredField, boolean>> = {};
    const missing: string[] = [];
    const malformed: string[] = [];

    if (!name) {
      nextInvalid.name = true;
      missing.push(nameLabel);
    }
    if (!phone) {
      nextInvalid.phone = true;
      missing.push(phoneLabel);
    } else if (phoneDigits.length < 7) {
      nextInvalid.phone = true;
      malformed.push(phoneLabel);
    }
    if (!email) {
      nextInvalid.email = true;
      missing.push(emailLabel);
    } else if (!EMAIL_PATTERN.test(email)) {
      nextInvalid.email = true;
      malformed.push(emailLabel);
    }
    if (!appointmentDate) {
      nextInvalid.appointment_date = true;
      missing.push(appointmentDateLabel);
    } else if (appointmentDate < today) {
      nextInvalid.appointment_date = true;
      malformed.push(`${appointmentDateLabel} (today or later)`);
    }
    if (!appointmentTime) {
      nextInvalid.appointment_time = true;
      missing.push(appointmentTimeLabel);
    }

    if (missing.length > 0 || malformed.length > 0) {
      event.preventDefault();
      setInvalidFields(nextInvalid);
      const parts: string[] = [];
      if (missing.length > 0) parts.push(`Please select or enter your ${formatList(missing)}`);
      if (malformed.length > 0) parts.push(`provide a valid ${formatList(malformed)}`);
      setValidationError(
        parts.length === 2
          ? `${parts[0]} and ${parts[1]} to submit this request.`
          : missing.length > 0
            ? `${parts[0]} to submit this request.`
            : `Please ${parts[0]}.`,
      );
      const firstKey = (["name", "phone", "email", "appointment_date", "appointment_time"] as RequiredField[]).find(
        (k) => nextInvalid[k],
      );
      const target = firstKey ? formEl.elements.namedItem(firstKey) : null;
      if (target instanceof HTMLElement) target.focus();
      return;
    }

    setInvalidFields({});
    setValidationError("");
    form.onSubmit(event);
  };

  const inputClass = (invalid?: boolean) =>
    cn(
      "h-11 w-full rounded-lg border bg-background px-3 text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:outline-none",
      invalid
        ? "border-destructive focus:border-destructive"
        : "border-border focus:border-foreground/40",
    );

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        {tag && (
          <motion.div {...rise(0)} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-foreground/85">
            <Sparkle aria-hidden="true" size={12} fill="currentColor" />
            <p className="text-[length:var(--text-small)]">{tag}</p>
          </motion.div>
        )}
        <MutedAccentTitle text={title} muted={mutedTitle} as="h2" className="mt-5 max-w-[18ch] text-[length:var(--text-h1)] [overflow-wrap:anywhere]" />
        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-[var(--gap)] lg:grid-cols-2">
          <motion.form {...rise(0.1)} onSubmit={handleSubmit} noValidate className="kit-card flex flex-col gap-5 p-6">
            {form.honeypot}
            <input type="hidden" name="timezone" value={timezone} />
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-[length:var(--text-small)] text-muted-foreground">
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
                  onChange={() => clearFieldError("name")}
                  placeholder={placeholders?.name ?? "Your name"}
                  className={inputClass(invalidFields.name)}
                />
              </label>
              <label className="flex flex-col gap-2 text-[length:var(--text-small)] text-muted-foreground">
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
                  onChange={() => clearFieldError("phone")}
                  placeholder={placeholders?.phone ?? ""}
                  className={inputClass(invalidFields.phone)}
                />
              </label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-[length:var(--text-small)] text-muted-foreground">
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
                  onChange={() => clearFieldError("email")}
                  placeholder={placeholders?.email ?? "you@email.com"}
                  className={inputClass(invalidFields.email)}
                />
              </label>
              <label className="flex flex-col gap-2 text-[length:var(--text-small)] text-muted-foreground">
                {companyLabel}
                <input type="text" name="company" autoComplete="organization" placeholder={placeholders?.company ?? "Your company"} className={inputClass()} />
              </label>
            </div>
            <div className="flex flex-col gap-2">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-[length:var(--text-small)] text-muted-foreground">
                  <span>
                    {appointmentDateLabel} <span aria-hidden="true" className="text-accent">*</span>
                  </span>
                  <input
                    type="date"
                    name="appointment_date"
                    min={minDate}
                    required
                    aria-required="true"
                    aria-invalid={invalidFields.appointment_date || undefined}
                    onChange={() => clearFieldError("appointment_date")}
                    className={cn(inputClass(invalidFields.appointment_date), "tabular-nums [color-scheme:light]")}
                  />
                </label>
                <label className="flex flex-col gap-2 text-[length:var(--text-small)] text-muted-foreground">
                  <span>
                    {appointmentTimeLabel} <span aria-hidden="true" className="text-accent">*</span>
                  </span>
                  <div className="relative">
                    <select
                      name="appointment_time"
                      value={selectedTime}
                      required
                      aria-required="true"
                      aria-invalid={invalidFields.appointment_time || undefined}
                      onChange={(e) => {
                        setSelectedTime(e.target.value);
                        clearFieldError("appointment_time");
                      }}
                      className={cn(
                        inputClass(invalidFields.appointment_time),
                        "appearance-none pr-9 tabular-nums",
                        !selectedTime && "text-muted-foreground",
                      )}
                    >
                      <option value="" disabled>
                        {appointmentTimePlaceholder}
                      </option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot} className="text-foreground">
                          {slot}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                  </div>
                </label>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[length:var(--text-label)] text-muted-foreground">
                <p className="flex items-center gap-1.5">
                  <Clock size={12} aria-hidden="true" className="shrink-0 text-accent" />
                  <span>Times shown in {timezone}</span>
                </p>
                <a href="#booking" className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground">
                  Book directly on Google Calendar
                </a>
              </div>
            </div>
            <label className="flex flex-1 flex-col gap-2 text-[length:var(--text-small)] text-muted-foreground">
              {messageLabel}
              <textarea name="message" rows={5} placeholder={placeholders?.message ?? "Tell us a little about your team"} className="min-h-32 w-full flex-1 resize-none rounded-lg border border-border bg-background px-3 py-3 text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none" />
            </label>
            {validationError && (
              <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-[length:var(--text-small)] text-foreground">
                {validationError}
              </p>
            )}
            {form.sent && confirmedSlot && (
              <div role="status" className="flex flex-col gap-2.5 rounded-lg border border-accent/40 bg-accent/10 px-3.5 py-3 text-[length:var(--text-small)] text-foreground">
                <p>
                  Requested appointment: <span className="font-medium tabular-nums">{formatDisplayDate(confirmedSlot.date)} at {confirmedSlot.time}</span> ({timezone}).
                </p>
                <a
                  href={confirmedCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-4 py-2 text-[length:var(--text-label)] font-medium text-background transition-opacity hover:opacity-90"
                >
                  <CalendarCheck2 size={14} aria-hidden="true" />
                  <span>Add to Google Calendar (with Google Meet)</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            )}
            <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary w-full">
              {form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : submitText}
              <ArrowRight size={14} aria-hidden="true" />
            </button>
            {reassurance && (
              <p className="flex items-center justify-center gap-2 text-center text-[length:var(--text-label)] text-muted-foreground">
                <ShieldCheck size={13} className="shrink-0 text-accent" aria-hidden="true" />
                <span>{reassurance}</span>
              </p>
            )}
          </motion.form>
          <motion.div
            ref={mediaRef}
            initial={reduce ? false : "hide"}
            animate={reduce || (mediaInView && mediaReady) ? "show" : "hide"}
            className="min-w-0"
          >
            <motion.div
              variants={{ hide: { clipPath: "inset(48% 0% 48% 0% round 14px)" }, show: { clipPath: "inset(0% 0% 0% 0% round 14px)" } }}
              transition={{ duration: 0.9, ease }}
              className="relative aspect-[4/3] min-h-[17rem] overflow-hidden rounded-[var(--radius-image)] lg:aspect-auto lg:h-full"
            >
              <motion.div style={reduce ? undefined : { y: drift }} className="absolute inset-x-0 -inset-y-[6%] will-change-transform">
                <FluidPanel seed={120} imageSrc={imageSrc} imageAlt={imageAlt} className="h-full w-full" />
              </motion.div>
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <motion.div
                  variants={{ hide: { opacity: 0, y: 24, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: base, ease, delay: 0.2, delayChildren: 0.3, staggerChildren: 0.06 } } }}
                  className={cn(
                    "rounded-[var(--radius)] border border-white/15 bg-black/30 p-3 text-white backdrop-blur-md",
                    variant === "reply" ? "flex w-max max-w-full items-center gap-3" : "flex w-full max-w-[21rem] flex-col gap-3",
                  )}
                >
                  {variant === "reply" && (
                    <>
                      {avatars.length > 0 && (
                        <div className="flex shrink-0">
                          {avatars.map((avatar, index) => (
                            <motion.div
                              key={index}
                              variants={pop}
                              className="-ml-2 flex size-8 items-center justify-center overflow-hidden rounded-full border-2 border-black/40 bg-white text-black first:ml-0"
                            >
                              {avatar.imageSrc ? (
                                <Media src={avatar.imageSrc} alt={avatar.imageAlt ?? ""} loading="lazy" decoding="async" className="size-full object-cover saturate-[0.9]" />
                              ) : (
                                <p className="text-[length:var(--text-label)] font-medium leading-none">{avatar.initials}</p>
                              )}
                            </motion.div>
                          ))}
                        </div>
                      )}
                      {note && <motion.p variants={row} className="whitespace-nowrap text-[length:var(--text-small)] leading-[1.3]">{note}</motion.p>}
                    </>
                  )}
                  {variant === "calendar" && (
                    <>
                      {calendar.title && <motion.p variants={row} className="text-[length:var(--text-small)] font-medium leading-[1.3]">{calendar.title}</motion.p>}
                      {calendar.days && calendar.days.length > 0 && (
                        <motion.div variants={row} className="grid auto-cols-fr grid-flow-col gap-1 border-y border-white/10 py-2">
                          {calendar.days.map((day, index) => (
                            <div key={index} className={cn("flex flex-col items-center gap-1 rounded-lg py-1.5", index === calendar.activeDay ? "bg-white text-black" : "text-white/70")}>
                              <p className="text-[length:var(--text-label)] leading-none">{day.label}</p>
                              <p className="text-[length:var(--text-small)] font-medium leading-none tabular-nums">{day.date}</p>
                            </div>
                          ))}
                        </motion.div>
                      )}
                      {calendar.slots && calendar.slots.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {calendar.slots.map((slot, index) => (
                            <motion.p key={index} variants={pop} className={cn("whitespace-nowrap rounded-full px-2.5 py-1 text-[length:var(--text-label)] leading-none tabular-nums", index === 0 ? "bg-white text-black" : "border border-white/30 text-white")}>
                              {slot}
                            </motion.p>
                          ))}
                        </div>
                      )}
                      {calendar.buttonText && (
                        <motion.a variants={row} href={calendar.href ?? "#"} className="flex h-9 items-center justify-center whitespace-nowrap rounded-lg bg-white px-3 text-[length:var(--text-small)] font-medium text-black">
                          {calendar.buttonText}
                        </motion.a>
                      )}
                    </>
                  )}
                  {variant === "status" && (
                    <>
                      {status.online && (
                        <motion.div variants={row} className="flex items-center gap-2">
                          <div aria-hidden="true" className="size-2 shrink-0 rounded-full bg-emerald-400" />
                          <p className="text-[length:var(--text-small)] font-medium leading-[1.3]">{status.online}</p>
                        </motion.div>
                      )}
                      {status.responseValue && (
                        <motion.div variants={row} className="flex items-baseline justify-between gap-4 border-t border-white/10 pt-3">
                          <p className="text-[length:var(--text-small)] text-white/70">{status.responseLabel}</p>
                          <p className="whitespace-nowrap text-[length:var(--text-h3)] font-medium leading-none tabular-nums">{status.responseValue}</p>
                        </motion.div>
                      )}
                      {status.queue && status.queue.length > 0 && (
                        <div className="flex flex-col">
                          {status.queue.map((item, index) => (
                            <motion.div key={index} variants={row} className="flex items-center justify-between gap-3 border-t border-white/10 py-2">
                              <p className="min-w-0 text-[length:var(--text-small)] leading-[1.3] [overflow-wrap:anywhere]">{item.title}</p>
                              <p className={cn("shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[length:var(--text-label)]", item.done ? "bg-white text-black" : "border border-white/30 text-white")}>{item.meta}</p>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactFluidForm;
