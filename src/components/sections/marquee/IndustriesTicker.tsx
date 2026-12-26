import {
  Briefcase,
  Building2,
  Car,
  Hammer,
  HeartPulse,
  Home,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

type IndustryItem = {
  label: string;
  icon: LucideIcon;
};

type IndustriesTickerProps = {
  eyebrow?: string;
  className?: string;
};

const INDUSTRIES: IndustryItem[] = [
  { label: "Contractors", icon: Hammer },
  { label: "Real Estate", icon: Building2 },
  { label: "Salons & Spas", icon: Sparkles },
  { label: "Auto Services", icon: Car },
  { label: "Health & Wellness", icon: HeartPulse },
  { label: "Dental & Medical", icon: Stethoscope },
  { label: "Professional Services", icon: Briefcase },
  { label: "Home Services", icon: Home },
];

export default function IndustriesTicker({
  eyebrow = "Built for growing service businesses",
  className = "",
}: IndustriesTickerProps) {
  const repeated = [...INDUSTRIES, ...INDUSTRIES];

  return (
    <section
      aria-label={eyebrow}
      className={`relative overflow-hidden border-y border-border/80 bg-card/55 py-7 ${className}`}
    >
      <p className="mb-5 px-[var(--gutter)] text-center text-[length:var(--text-label)] font-medium uppercase tracking-[0.12em] text-muted-foreground">
        {eyebrow}
      </p>

      <div className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex shrink-0 items-center gap-3.5 pr-3.5 animate-marquee-horizontal [animation-duration:38s] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {repeated.map((item, idx) => {
            const Icon = item.icon;
            const copy = idx < INDUSTRIES.length ? "a" : "b";
            return (
              <div
                key={`${item.label}-${copy}`}
                aria-hidden={idx >= INDUSTRIES.length}
                className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-background px-4 py-2 text-[length:var(--text-small)] font-medium text-foreground/85"
              >
                <span className="flex size-6 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Icon aria-hidden="true" size={13} />
                </span>
                <span className="whitespace-nowrap">{item.label}</span>
              </div>
            );
          })}
        </div>

        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-3.5 pr-3.5 animate-marquee-horizontal [animation-duration:38s] group-hover:[animation-play-state:paused] motion-reduce:hidden"
        >
          {repeated.map((item, idx) => {
            const Icon = item.icon;
            const copy = idx < INDUSTRIES.length ? "c" : "d";
            return (
              <div
                key={`${item.label}-${copy}`}
                className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-background px-4 py-2 text-[length:var(--text-small)] font-medium text-foreground/85"
              >
                <span className="flex size-6 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Icon aria-hidden="true" size={13} />
                </span>
                <span className="whitespace-nowrap">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
