import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Sparkle } from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

type CostStat = {
  value: string;
  headline: string;
  detail: string;
};

type SpeedCostStatsProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  stats?: CostStat[];
  calloutLead?: string;
  calloutBody?: string;
  className?: string;
};

const DEFAULT_STATS: CostStat[] = [
  {
    value: "78%",
    headline: "of leads buy from whoever replies first",
    detail: "Not the cheapest. Not the biggest. The fastest to respond.",
  },
  {
    value: "21×",
    headline: "more likely to convert under 5 minutes",
    detail: "After an hour, you're a stranger again. After a day, you're history.",
  },
  {
    value: "35%",
    headline: "of inbound leads never get a follow-up",
    detail: "A third of your pipeline left sitting quiet in an inbox.",
  },
  {
    value: "$0",
    headline: "what a cold lead is worth after 24 hours",
    detail: "By then, they've already booked someone else who answered first.",
  },
];

export default function SpeedCostStats({
  label = "The cost of doing nothing",
  title = "You're not losing deals on price. You're losing them on speed.",
  mutedTitle = "losing them on speed.",
  description = "Every lead that sits in your inbox for an hour, a day, or a weekend is an opportunity handed to whoever answered first. The math runs quietly against slow follow-up every single day.",
  stats = DEFAULT_STATS,
  calloutLead = "NuvaLuxe Collective doesn't make you faster.",
  calloutBody = "It makes speed automatic — 24/7, without hiring another seat, lifting a finger after hours, or working another weekend.",
  className = "",
}: SpeedCostStatsProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  return (
    <section
      aria-label={label}
      className={`relative bg-background py-[var(--section-space)] text-foreground ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[46rem] flex-col items-center text-center">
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

          <p className="mt-5 max-w-[38rem] text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="mt-[clamp(2.25rem,4.5vw,3.75rem)] overflow-hidden rounded-[var(--radius-card)] border border-border bg-card">
          <div className="grid divide-y divide-border md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.headline}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: base * 0.85, ease, delay: i * 0.06 }}
                className={`flex flex-col justify-between p-6 sm:p-8 ${
                  i >= 2 ? "md:border-t md:border-border lg:border-t-0" : ""
                } ${i % 2 === 1 ? "md:border-l md:border-border lg:border-l-0" : ""}`}
              >
                <div>
                  <p className="font-heading text-[clamp(2.5rem,1.9rem+2vw,3.5rem)] font-medium leading-none tracking-[-0.045em] tabular-nums text-foreground">
                    {stat.value}
                  </p>
                  <h3 className="mt-4 text-[length:var(--text-body)] font-medium leading-[1.35] tracking-[-0.015em] text-foreground">
                    {stat.headline}
                  </h3>
                </div>
                <p className="mt-5 border-t border-border/80 pt-4 text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                  {stat.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: base, ease, delay: 0.12 }}
          className="relative mx-auto mt-8 max-w-[46rem] overflow-hidden rounded-[var(--radius-card)] border border-foreground/10 bg-deep px-7 py-7 text-center text-white shadow-[0_32px_90px_-28px_rgba(13,13,12,0.35)] sm:px-10 sm:py-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-16 size-48 rounded-full bg-accent/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-12 size-44 rounded-full bg-accent/10 blur-3xl"
          />
          <p className="relative font-heading text-[length:var(--text-h3)] font-medium leading-[1.25] tracking-[-0.025em] text-white">
            {calloutLead}
          </p>
          <p className="relative mx-auto mt-2.5 max-w-[34rem] text-[length:var(--text-small)] leading-[1.6] text-white/75">
            {calloutBody}
          </p>
          <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contact"
              className="group inline-flex min-h-[2.75rem] items-center justify-center gap-2 rounded-full bg-accent px-5 text-[length:var(--text-small)] font-medium text-accent-foreground transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
            >
              <span>See Where Your Leads Leak</span>
              <ArrowRight
                aria-hidden="true"
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#stories"
              className="inline-flex min-h-[2.75rem] items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-5 text-[length:var(--text-small)] font-medium text-white transition-colors hover:border-white/40 hover:bg-white/12"
            >
              <span>Explore Outcomes</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
