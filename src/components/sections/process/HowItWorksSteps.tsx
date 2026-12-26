import { motion, useReducedMotion } from "motion/react";
import { CalendarCheck2, Globe, Sparkle, Sparkles, type LucideIcon } from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

export type HowItWorksStep = {
  number: string;
  title: string;
  description: string;
  iconKey: "globe" | "sparkles" | "calendar";
};

type HowItWorksStepsProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  steps?: HowItWorksStep[];
  className?: string;
};

const ICON_MAP: Record<HowItWorksStep["iconKey"], LucideIcon> = {
  globe: Globe,
  sparkles: Sparkles,
  calendar: CalendarCheck2,
};

const DEFAULT_STEPS: HowItWorksStep[] = [
  {
    number: "01",
    title: "Get online — in days, not months",
    description:
      "We launch a sharp, mobile-optimized site tailored to your brand and built to convert inquiries. No six-month build or bloated agency cycle.",
    iconKey: "globe",
  },
  {
    number: "02",
    title: "Turn the AI loose on every lead",
    description:
      "Lead capture, instant qualification, and after-hours follow-up go live. Every inquiry gets a tailored reply at 2 AM or 2 PM, weekend or weekday.",
    iconKey: "sparkles",
  },
  {
    number: "03",
    title: "Let appointments book themselves",
    description:
      "Qualified prospects schedule straight onto your live calendar. Confirmations and reminders fire automatically so you stop chasing and start closing.",
    iconKey: "calendar",
  },
];

export default function HowItWorksSteps({
  label = "How it works",
  title = "From live site to booked appointment — in three moves.",
  mutedTitle = "in three moves.",
  description = "No bloated platform to learn. No extra front-desk hire required. NuvaLuxe handles the quiet steps where leads usually slip through the cracks.",
  steps = DEFAULT_STEPS,
  className = "",
}: HowItWorksStepsProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  return (
    <section
      aria-label={label}
      className={`relative border-t border-border/70 bg-background py-[var(--section-space)] text-foreground ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="max-w-[44rem]">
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

        <ol className="mt-[clamp(2.25rem,4.5vw,3.75rem)] grid gap-[var(--gap)] md:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = ICON_MAP[step.iconKey];
            const isHighlighted = i === 1;
            return (
              <motion.li
                key={step.number}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: base * 0.9, ease, delay: i * 0.08 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] p-7 sm:p-8 ${
                  isHighlighted
                    ? "bg-deep text-white shadow-[0_32px_90px_-28px_rgba(13,13,12,0.38)] ring-1 ring-accent/40"
                    : "card"
                }`}
              >
                {isHighlighted && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full bg-accent/20 blur-3xl"
                  />
                )}

                <div className="relative flex items-start justify-between gap-4">
                  <span
                    className={`flex size-11 items-center justify-center rounded-full border ${
                      isHighlighted
                        ? "border-accent/40 bg-accent/15 text-accent"
                        : "border-border bg-background text-foreground"
                    }`}
                  >
                    <Icon aria-hidden="true" size={18} />
                  </span>
                  <span
                    aria-hidden="true"
                    className={`font-heading text-[clamp(2.75rem,2.2rem+1.6vw,3.75rem)] font-medium leading-none tracking-[-0.05em] tabular-nums ${
                      isHighlighted ? "text-white/15" : "text-foreground/10"
                    }`}
                  >
                    {step.number}
                  </span>
                </div>

                <div className="relative mt-10">
                  <h3
                    className={`font-heading text-[length:var(--text-h3)] font-medium leading-[1.2] tracking-[-0.025em] ${
                      isHighlighted ? "text-white" : "text-foreground"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-3 text-[length:var(--text-small)] leading-[1.6] ${
                      isHighlighted ? "text-white/75" : "text-muted-foreground"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
