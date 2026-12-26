import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import GradientWaveText from "@/components/showcase/GradientWaveText";
import { useKitMotion } from "@/components/kit/kitMotion";

type Metric = {
  value: string;
  label: string;
  detail: string;
};

type KeynoteManifestoProps = {
  label?: string;
  statement?: string;
  metrics?: Metric[];
  className?: string;
};

const DEFAULT_METRICS: Metric[] = [
  { value: "< 45s", label: "First response window", detail: "Day, night, and weekends" },
  { value: "24/7", label: "After-hours capture", detail: "Web forms, ads, and SMS" },
  { value: "100%", label: "Full context handoff", detail: "Synced directly to your CRM" },
];

export default function KeynoteManifesto({
  label = "The standard has shifted",
  statement = "Every unanswered inquiry is revenue choosing the next name on the list. NuvaLuxe builds the quiet system that answers first, qualifies effortlessly, and fills your calendar while you sleep.",
  metrics = DEFAULT_METRICS,
  className = "",
}: KeynoteManifestoProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const ref = useRef<HTMLElement>(null);

  return (
    <section
      ref={ref}
      aria-label="Philosophy"
      className={`relative border-y border-border/70 bg-background py-[clamp(4.5rem,3.5rem+5vw,9.5rem)] ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="max-w-[64rem]">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: base, ease }}
            className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.09em] text-muted-foreground"
          >
            {label}
          </motion.p>

          <GradientWaveText
            as="h2"
            text={statement}
            waveColor="var(--accent)"
            startOpacity={0.18}
            start="top 85%"
            end="center 42%"
            className="mt-7 font-heading text-[clamp(2rem,1.4rem+2.5vw,3.75rem)] font-medium leading-[1.09] tracking-[-0.04em] text-foreground"
          />
        </div>

        <div className="mt-16 grid gap-8 border-t border-border pt-10 md:grid-cols-3 md:gap-10">
          {metrics.map((metric, i) => (
            <motion.div
              key={`${metric.label}-${i}`}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: base * 0.9, ease, delay: i * 0.08 }}
              className="flex flex-col"
            >
              <p className="font-heading text-[clamp(2.25rem,1.7rem+1.6vw,3.25rem)] font-medium leading-none tracking-[-0.045em] tabular-nums text-foreground">
                {metric.value}
              </p>
              <p className="mt-3 text-[length:var(--text-body)] font-medium text-foreground">{metric.label}</p>
              <p className="mt-1 text-[length:var(--text-small)] text-muted-foreground">{metric.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
