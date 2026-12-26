import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Minus, Sparkle } from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

type MatrixRow = {
  capability: string;
  launch: boolean;
  growth: boolean;
  dominance: boolean;
};

type ComparePlansTableProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  className?: string;
};

const ROWS: MatrixRow[] = [
  { capability: "Professional website", launch: true, growth: true, dominance: true },
  { capability: "Hosting & maintenance", launch: true, growth: true, dominance: true },
  { capability: "Lead capture forms", launch: true, growth: true, dominance: true },
  { capability: "CRM & sales pipeline", launch: false, growth: true, dominance: true },
  { capability: "AI lead qualification", launch: false, growth: true, dominance: true },
  { capability: "Automated follow-up (email & SMS)", launch: false, growth: true, dominance: true },
  { capability: "Appointment automation", launch: false, growth: true, dominance: true },
  { capability: "Missed-call text-back", launch: false, growth: true, dominance: true },
  { capability: "Review request automation", launch: false, growth: true, dominance: true },
  { capability: "AI phone receptionist", launch: false, growth: false, dominance: true },
  { capability: "Custom AI agent workflows", launch: false, growth: false, dominance: true },
  { capability: "Advanced integrations", launch: false, growth: false, dominance: true },
];

const StatusMark = ({ included, featured = false }: { included: boolean; featured?: boolean }) => {
  if (included) {
    return (
      <span
        aria-label="Included"
        className={`mx-auto flex size-6 items-center justify-center rounded-full ${
          featured ? "bg-accent text-accent-foreground" : "bg-foreground/10 text-foreground"
        }`}
      >
        <Check aria-hidden="true" size={13} strokeWidth={2.5} />
      </span>
    );
  }
  return (
    <span aria-label="Not included" className="mx-auto flex size-6 items-center justify-center text-muted-foreground/55">
      <Minus aria-hidden="true" size={14} />
    </span>
  );
};

export default function ComparePlansTable({
  label = "Compare plans",
  title = "Why Growth is the tier most businesses pick.",
  mutedTitle = "most businesses pick.",
  description = "Launch gets your presence online. Dominance deploys AI across phone, web, and custom workflows. Growth pairs every core acquisition and automation capability in one balanced system.",
  ctaText = "Request My Free Digital Presence Audit",
  ctaHref = "#contact",
  className = "",
}: ComparePlansTableProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  return (
    <section
      aria-label={label}
      className={`relative border-t border-border/70 bg-background py-[var(--section-space)] text-foreground ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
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

            <p className="mt-4 max-w-[38rem] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
              {description}
            </p>
          </div>

          <a href={ctaHref} className="btn-primary group shrink-0 self-start lg:self-end">
            <span>{ctaText}</span>
            <ArrowRight
              aria-hidden="true"
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: base * 0.9, ease }}
          className="mt-12 overflow-hidden rounded-[var(--radius-card)] border border-border bg-card"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border">
                  <th
                    scope="col"
                    className="w-[40%] px-6 py-5 text-[length:var(--text-small)] font-medium text-muted-foreground"
                  >
                    Capability
                  </th>
                  <th scope="col" className="w-[20%] px-4 py-5 text-center align-bottom">
                    <p className="font-heading text-[length:var(--text-h3)] font-medium tracking-[-0.02em] text-foreground">
                      Launch
                    </p>
                    <p className="mt-1 text-[length:var(--text-label)] font-medium tabular-nums text-foreground/80">
                      $99/mo
                    </p>
                    <p className="mt-0.5 text-[length:0.6875rem] font-normal tabular-nums text-muted-foreground">
                      $497 setup
                    </p>
                  </th>
                  <th scope="col" className="w-[20%] bg-deep px-4 py-5 text-center align-bottom text-white">
                    <span className="mb-2 inline-flex items-center rounded-full border border-accent/45 bg-accent/20 px-2.5 py-0.5 text-[length:0.625rem] font-medium uppercase tracking-[0.08em] text-accent">
                      Most Popular
                    </span>
                    <p className="font-heading text-[length:var(--text-h3)] font-medium tracking-[-0.02em] text-white">
                      Growth
                    </p>
                    <p className="mt-1 text-[length:var(--text-label)] font-medium tabular-nums text-accent">
                      $397/mo
                    </p>
                    <p className="mt-0.5 text-[length:0.6875rem] font-normal tabular-nums text-white/60">
                      $1,497 setup
                    </p>
                  </th>
                  <th scope="col" className="w-[20%] px-4 py-5 text-center align-bottom">
                    <p className="font-heading text-[length:var(--text-h3)] font-medium tracking-[-0.02em] text-foreground">
                      Dominance
                    </p>
                    <p className="mt-1 text-[length:var(--text-label)] font-medium tabular-nums text-foreground/80">
                      $997/mo
                    </p>
                    <p className="mt-0.5 text-[length:0.6875rem] font-normal tabular-nums text-muted-foreground">
                      $2,997 setup
                    </p>
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, idx) => (
                  <tr
                    key={row.capability}
                    className={idx < ROWS.length - 1 ? "border-b border-border/80" : ""}
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 text-[length:var(--text-small)] font-medium text-foreground/90"
                    >
                      {row.capability}
                    </th>
                    <td className="px-4 py-4 text-center">
                      <StatusMark included={row.launch} />
                    </td>
                    <td className="bg-deep px-4 py-4 text-center">
                      <StatusMark included={row.growth} featured />
                    </td>
                    <td className="px-4 py-4 text-center">
                      <StatusMark included={row.dominance} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
