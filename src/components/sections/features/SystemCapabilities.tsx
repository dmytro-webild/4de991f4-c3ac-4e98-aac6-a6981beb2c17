import { motion, useReducedMotion } from "motion/react";
import {
  CalendarCheck2,
  Database,
  PhoneMissed,
  Send,
  Sparkle,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

type Capability = {
  title: string;
  description: string;
  badge?: string;
  icon: LucideIcon;
  featured?: boolean;
};

type SystemCapabilitiesProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  className?: string;
};

const CAPABILITIES: Capability[] = [
  {
    title: "AI Lead Qualification",
    badge: "Active Lead Scorer",
    description:
      "Every lead gets engaged in seconds, asked the questions that separate buyers from browsers, scored, and surfaced immediately so your team prioritizes real opportunities.",
    icon: Sparkles,
    featured: true,
  },
  {
    title: "Automated Scheduling",
    description:
      "Qualified prospects book straight to your calendar. No phone tag, no checking back later, and no deal lost to whoever answered first.",
    icon: CalendarCheck2,
  },
  {
    title: "Missed-Call Text-Back",
    description:
      "Every missed call automatically triggers a warm text-back so leads that would have gone to voicemail stay engaged with your business.",
    icon: PhoneMissed,
  },
  {
    title: "Smart Follow-Up",
    description:
      "Coordinated email and SMS sequences re-engage every inquiry automatically — keeping conversations warm without manual chasing.",
    icon: Send,
  },
  {
    title: "Unified CRM",
    description:
      "Every contact, transcript, and pipeline stage lives in one clean view so nothing slips between spreadsheets, texts, and inboxes.",
    icon: Database,
  },
];

export default function SystemCapabilities({
  label = "What it does",
  title = "One system. Every step. No cracks to fall through.",
  mutedTitle = "No cracks to fall through.",
  description = "From the first click to the booked appointment — NuvaLuxe handles the follow-ups, callbacks, and scheduling that usually slip through the cracks.",
  className = "",
}: SystemCapabilitiesProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  return (
    <section
      aria-label={label}
      className={`relative border-t border-border/70 bg-background py-[var(--section-space)] text-foreground ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="max-w-[46rem]">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-foreground/85">
            <Sparkle aria-hidden="true" size={11} className="text-accent" fill="currentColor" />
            <p className="text-[length:var(--text-label)] font-medium leading-none">{label}</p>
          </div>

          <MutedAccentTitle
            as="h2"
            text={title}
            muted={mutedTitle}
            className="mt-6 text-[length:var(--text-h1)] font-medium leading-[1.04] tracking-[-0.045em]"
          />

          <p className="mt-5 max-w-[38rem] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
            {description}
          </p>
        </div>

        <ul className="mt-[clamp(2.25rem,4.5vw,3.75rem)] grid gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-5">
          {CAPABILITIES.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.title}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: base * 0.85, ease, delay: i * 0.06 }}
                className={`relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] p-6 ${
                  item.featured
                    ? "bg-deep text-white shadow-[0_32px_80px_-28px_rgba(13,13,12,0.4)] ring-1 ring-accent/45 sm:col-span-2 lg:col-span-1"
                    : "card transition-colors duration-300 hover:border-foreground/20"
                }`}
              >
                {item.featured && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-accent/25 blur-3xl"
                  />
                )}

                <div className="relative flex flex-wrap items-center gap-3">
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-full border ${
                      item.featured
                        ? "border-accent/40 bg-accent/15 text-accent"
                        : "border-border bg-background text-foreground"
                    }`}
                  >
                    <Icon aria-hidden="true" size={17} />
                  </span>

                  {item.badge && (
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-accent/40 bg-accent/15 px-2.5 py-1 text-[length:0.6875rem] font-medium leading-none text-accent">
                      <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                      {item.badge}
                    </span>
                  )}
                </div>

                <div className="relative mt-8">
                  <h3
                    className={`font-heading text-[length:var(--text-h3)] font-medium leading-[1.2] tracking-[-0.025em] ${
                      item.featured ? "text-white" : "text-foreground"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-3 text-[length:var(--text-small)] leading-[1.58] ${
                      item.featured ? "text-white/75" : "text-muted-foreground"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
