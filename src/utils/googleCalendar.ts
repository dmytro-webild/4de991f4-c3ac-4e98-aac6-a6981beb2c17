export const CALENDAR_HOST_EMAIL = "chris@nuvaluxecollective.com";

export type GoogleCalendarEventInput = {
  title: string;
  date: string;
  time: string;
  durationMinutes: number;
  details: string;
  timezone?: string;
  hostEmail?: string;
  attendeeEmail?: string;
  meetUrl?: string;
};

export function parseDurationMinutes(label: string, fallback = 30): number {
  const match = label.match(/(\d+)/);
  if (!match) return fallback;
  const parsed = Number.parseInt(match[1], 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function parseTimeSlot(timeLabel: string): { hours: number; minutes: number } | null {
  const match = timeLabel.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;

  let hours = Number.parseInt(match[1], 10);
  const minutes = Number.parseInt(match[2], 10);
  const period = match[3].toUpperCase();

  if (hours < 1 || hours > 12 || minutes < 0 || minutes > 59) return null;
  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  return { hours, minutes };
}

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

function formatGoogleDateParts(
  year: number,
  month: number,
  day: number,
  hours: number,
  minutes: number,
): string {
  return `${year}${pad2(month)}${pad2(day)}T${pad2(hours)}${pad2(minutes)}00`;
}

function getIanaTimezone(): string | undefined {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return tz && tz.includes("/") ? tz : undefined;
  } catch {
    return undefined;
  }
}

export function buildGoogleCalendarEventUrl({
  title,
  date,
  time,
  durationMinutes,
  details,
  timezone,
  hostEmail = CALENDAR_HOST_EMAIL,
  attendeeEmail,
  meetUrl,
}: GoogleCalendarEventInput): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
  });

  const dateMatch = date.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const parsedTime = parseTimeSlot(time);

  if (dateMatch && parsedTime) {
    const year = Number.parseInt(dateMatch[1], 10);
    const month = Number.parseInt(dateMatch[2], 10);
    const day = Number.parseInt(dateMatch[3], 10);

    const startDate = new Date(year, month - 1, day, parsedTime.hours, parsedTime.minutes, 0, 0);
    const endDate = new Date(startDate.getTime() + durationMinutes * 60_000);

    const startStr = formatGoogleDateParts(
      startDate.getFullYear(),
      startDate.getMonth() + 1,
      startDate.getDate(),
      startDate.getHours(),
      startDate.getMinutes(),
    );
    const endStr = formatGoogleDateParts(
      endDate.getFullYear(),
      endDate.getMonth() + 1,
      endDate.getDate(),
      endDate.getHours(),
      endDate.getMinutes(),
    );
    params.set("dates", `${startStr}/${endStr}`);
  }

  const resolvedTz = timezone && timezone.includes("/") ? timezone : getIanaTimezone();
  if (resolvedTz) {
    params.set("ctz", resolvedTz);
  }

  const cleanMeet = meetUrl?.trim();
  const fullDetails = cleanMeet
    ? `${details}

Google Meet link: ${cleanMeet}`
    : `${details}

Video conferencing: Click "Add Google Meet video conferencing" in Google Calendar to generate your live Google Meet link before sending.`;

  params.set("details", fullDetails);
  params.set("location", cleanMeet || "Google Meet (add video link in Google Calendar)");

  const guests = [hostEmail.trim()];
  const trimmedAttendee = attendeeEmail?.trim();
  if (trimmedAttendee && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedAttendee)) {
    if (trimmedAttendee.toLowerCase() !== hostEmail.trim().toLowerCase()) {
      guests.push(trimmedAttendee);
    }
  }
  params.set("add", guests.filter(Boolean).join(","));

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function getTodayDateInputValue(): string {
  const now = new Date();
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
}

export function formatDisplayDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
