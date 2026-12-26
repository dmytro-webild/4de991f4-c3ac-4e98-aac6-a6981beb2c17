import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Crown, Globe, ShieldCheck, Sparkle, Sparkles, type LucideIcon } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";

export type PricingIconKey = "globe" | "sparkles" | "crown";

export type Plan = {
  badge?: string;
  ribbon?: string;
  subtitle?: string;
  name: string;
  price: string;
  period?: string;
  setupFee?: string;
  description?: string;
  featuresLead?: string;
  features?: string[];
  bestFor?: string;
  button?: { text: string; href: string };
  featured?: boolean;
  icon?: PricingIconKey;
};

type PricingFluidPlansProps = {
  label?: string;
  title?: string;
  accentTitle?: string;
  mutedTitle?: string;
  description?: string;
  button?: { text: string; href: string };
  footnote?: string;
  items?: Plan[];
  className?: string;
};

const ICON_MAP: Record<PricingIconKey, LucideIcon> = {
  globe: Globe,
  sparkles: Sparkles,
  crown: Crown,
};

const DEFAULT_ITEMS: Plan[] = [
  {
    badge: "Get Online",
    subtitle: "Website Essentials",
    name: "Launch",
    price: "$99",
    period: "/month",
    setupFee: "One-time setup: $497",
    description:
      "Let me be blunt. A Facebook page is not a business asset — it's a lease on somebody else's land they can revoke any time they want. Launch puts a real, findable, trust-building website under your name. The floor every business needs. Not the ceiling. The floor.",
    features: [
      "Professional Business Website",
      "Reliable Website Hosting",
      "Mobile-Optimized Design",
      "Lead Capture Forms",
      "Basic Search Engine Optimization",
      "Basic Website Analytics",
      "Website Maintenance & Support",
    ],
    bestFor:
      "The owner who knows 'get a website' has been on the to-do list for two years. This is how you stop saying that and start being found. Your floor. Start here.",
    button: { text: "Choose Launch", href: "#contact" },
    icon: "globe",
  },
  {
    ribbon: "Most Popular — Best Value",
    badge: "Best Value",
    subtitle: "AI Appointment Engine",
    name: "Growth",
    price: "$397",
    period: "/month",
    setupFee: "One-time setup: $1,497",
    description:
      "A website that collects leads and nobody follows up isn't an asset — it's a leak. Every lead that dies in your inbox is money your competitor is depositing right now. Growth is an AI sales assistant that engages, qualifies, and books every lead — in seconds, not days. Plug the leak.",
    featuresLead: "Everything in Launch, plus:",
    features: [
      "AI Lead Qualification Assistant",
      "Automated Appointment Scheduling",
      "Smart Lead Follow-Up (Email & SMS)",
      "CRM & Sales Pipeline",
      "Missed-Call Text-Back",
      "Appointment Reminders",
      "Lead Reactivation Campaigns",
      "Review Request Automation",
      "Conversion Reporting",
    ],
    bestFor:
      "The owner who's tired of watching good leads rot in the inbox. Contractors, real estate, salons, auto — anyone who'd rather book appointments than chase them. This is where the money is.",
    button: { text: "Choose Growth", href: "#contact" },
    featured: true,
    icon: "sparkles",
  },
  {
    badge: "Premium",
    subtitle: "AI Business System",
    name: "Dominance",
    price: "$997",
    period: "/month",
    setupFee: "One-time setup: $2,997",
    description:
      "When the phone won't stop ringing and the leads won't stop coming, you don't need another tool — you need a front office that never sleeps, never calls in sick, and never lets a deal slip. Dominance puts an AI on every channel: phone, web, and workflow. Built to scale. This is the big one.",
    featuresLead: "Everything in Growth, plus:",
    features: [
      "24/7 AI Phone Receptionist",
      "AI Appointment Booking by Phone",
      "Advanced Lead Routing",
      "Multi-Step Sales Automations",
      "Custom AI Agent Workflows",
      "Custom Integrations",
      "Advanced Performance Reporting",
      "Priority Technical Support",
    ],
    bestFor:
      "The established business with volume, a team, and complexity that's outgrown spreadsheets and sticky notes. When Growth isn't enough and you need AI answering the phones too. This is the top.",
    button: { text: "Choose Dominance", href: "#contact" },
    icon: "crown",
  },
];

const columns = (count: number) => {
  if (count <= 1) return "mx-auto max-w-[28rem] grid-cols-1";
  if (count === 2) return "grid-cols-1 lg:grid-cols-2";
  if (count === 4) return "grid-cols-1 lg:grid-cols-2 xl:grid-cols-4";
  return "grid-cols-1 lg:grid-cols-3";
};

export default function PricingFluidPlans({
  label = "Pricing",
  title = "Three ways to grow.",
  accentTitle = "One smart investment.",
  mutedTitle,
  description = "Whether you're getting online or ready to automate the entire customer acquisition process — there's a package built for where your business is today. And where it's going next.",
  button,
  footnote = "One-time setup fee on every plan. No long-term contracts — cancel anytime. We earn your business every month or you leave.",
  items = DEFAULT_ITEMS,
  className = "",
}: PricingFluidPlansProps) {
  const reduce = useReducedMotion();
  const { ease, base, fast } = useKitMotion();
  const secondLine = accentTitle ?? mutedTitle;

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  return (
    <section
      aria-label={label || title}
      className={`relative isolate overflow-hidden bg-deep py-[var(--section-space)] text-white ${className}`}
    >
      {/* Subtle architectural grid & ambient warm-gold glows matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.14] [background-image:linear-gradient(to_right,rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_at_50%_38%,#000_0%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[34rem] w-[58rem] -translate-x-1/2 rounded-full bg-accent/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-[10%] -z-10 size-72 rounded-full bg-accent/8 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[8%] -z-10 size-80 rounded-full bg-accent/10 blur-[120px]"
      />

      <div className="mx-auto w-[var(--container)]">
        {/* Centered Header */}
        <div className="mx-auto flex max-w-[48rem] flex-col items-center text-center">
          {label && (
            <motion.div
              {...rise(0)}
              className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 backdrop-blur-sm"
            >
              <Sparkle size={11} fill="currentColor" className="text-accent" aria-hidden="true" />
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.12em] leading-none text-accent">
                {label}
              </p>
            </motion.div>
          )}

          <motion.h2
            {...rise(0.06)}
            className="mt-6 font-heading text-[length:var(--text-h1)] font-medium leading-[1.04] tracking-[-0.045em] text-white"
          >
            <span className="block">{title}</span>
            {secondLine && (
              <span className="mt-1 block bg-gradient-to-r from-accent via-[#f1dca0] to-accent bg-clip-text text-transparent">
                {secondLine}
              </span>
            )}
          </motion.h2>

          {description && (
            <motion.p
              {...rise(0.12)}
              className="mt-5 max-w-[42rem] text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-white/70"
            >
              {description}
            </motion.p>
          )}

          {button && (
            <motion.div {...rise(0.18)} className="mt-7">
              <a
                href={button.href}
                className="inline-flex min-h-[2.95rem] items-center justify-center gap-2 rounded-full bg-accent px-6 text-[length:var(--text-small)] font-medium text-accent-foreground transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
              >
                {button.text}
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </motion.div>
          )}
        </div>

        {/* Three-Tier Card Grid */}
        <ul
          className={`mt-[clamp(3rem,5vw,4.5rem)] grid items-stretch gap-6 lg:gap-7 ${columns(items.length)}`}
        >
          {items.map((plan, index) => {
            const featured = plan.featured ?? (items.length === 3 && index === 1);
            const fallbackIcon: PricingIconKey = index === 0 ? "globe" : index === 1 ? "sparkles" : "crown";
            const Icon = ICON_MAP[plan.icon ?? fallbackIcon];

            return (
              <motion.li
                key={`${plan.name}-${index}`}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: base * 0.9, ease, delay: index * 0.08 }}
                className={`group relative flex min-w-0 flex-col rounded-[var(--radius-card)] p-7 sm:p-8 ${
                  plan.ribbon ? "mt-5 lg:mt-0" : ""
                } ${
                  featured
                    ? "border border-accent/60 bg-gradient-to-b from-[#1a1710] via-[#13120e] to-[#0f0e0b] shadow-[0_0_0_1px_rgba(201,162,39,0.22),0_32px_90px_-24px_rgba(201,162,39,0.34)] lg:-my-3 lg:py-10"
                    : "border border-white/10 bg-white/[0.03] backdrop-blur-md transition-colors duration-300 hover:border-white/20"
                }`}
              >
                {/* Internal top glow on featured tier */}
                {featured && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-44 rounded-t-[var(--radius-card)] bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,162,39,0.24)_0%,transparent_72%)]"
                  />
                )}

                {/* Elevated Top Ribbon */}
                {plan.ribbon && (
                  <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-accent/40 bg-accent px-4 py-1.5 text-[length:0.6875rem] font-semibold uppercase tracking-[0.09em] text-accent-foreground shadow-[0_10px_28px_-8px_rgba(201,162,39,0.65)]">
                      <Sparkle size={10} fill="currentColor" aria-hidden="true" />
                      {plan.ribbon}
                    </span>
                  </div>
                )}

                {/* Icon Tile + Eyebrow Badge */}
                <div className="relative flex items-center justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className={`flex size-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
                      featured
                        ? "border-accent/50 bg-accent/18 text-accent shadow-[0_0_24px_-4px_rgba(201,162,39,0.45)]"
                        : "border-white/12 bg-white/[0.05] text-accent/90"
                    }`}
                  >
                    <Icon size={19} />
                  </span>

                  {plan.badge && (
                    <span
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-[length:0.6875rem] font-medium uppercase tracking-[0.08em] leading-none ${
                        featured
                          ? "border-accent/45 bg-accent/15 text-accent"
                          : "border-white/12 bg-white/[0.05] text-white/75"
                      }`}
                    >
                      {featured && <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />}
                      {plan.badge}
                    </span>
                  )}
                </div>

                {/* Subtitle & Tier Name */}
                <div className="relative mt-6">
                  {plan.subtitle && (
                    <p
                      className={`text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] ${
                        featured ? "text-accent" : "text-white/55"
                      }`}
                    >
                      {plan.subtitle}
                    </p>
                  )}
                  <h3 className="mt-1.5 font-heading text-[length:var(--text-h2)] font-medium leading-[1.08] tracking-[-0.035em] text-white">
                    {plan.name}
                  </h3>
                </div>

                {/* Price & One-Time Setup */}
                <div className="relative mt-5">
                  <div className="flex items-baseline gap-1.5">
                    <p className="font-heading text-[clamp(2.75rem,2.2rem+1.6vw,3.5rem)] font-medium leading-none tracking-[-0.045em] tabular-nums text-white">
                      {plan.price}
                    </p>
                    {plan.period && (
                      <p className="text-[length:var(--text-small)] font-medium text-white/55">{plan.period}</p>
                    )}
                  </div>

                  {plan.setupFee && (
                    <div
                      className={`mt-3 inline-flex items-center rounded-full border px-3 py-1 text-[length:var(--text-label)] font-medium tabular-nums ${
                        featured
                          ? "border-accent/35 bg-accent/12 text-[#f1dca0]"
                          : "border-white/10 bg-white/[0.04] text-white/70"
                      }`}
                    >
                      {plan.setupFee}
                    </div>
                  )}
                </div>

                {/* Tier Positioning Copy */}
                {plan.description && (
                  <p className="relative mt-5 text-[length:var(--text-small)] leading-[1.65] text-white/72">
                    {plan.description}
                  </p>
                )}

                {/* Hairline Divider */}
                <div
                  aria-hidden="true"
                  className={`relative my-6 h-px ${
                    featured
                      ? "bg-gradient-to-r from-transparent via-accent/45 to-transparent"
                      : "bg-white/10"
                  }`}
                />

                {/* Included Features */}
                {plan.features && plan.features.length > 0 && (
                  <div className="relative flex flex-col">
                    {plan.featuresLead && (
                      <p
                        className={`mb-4 text-[length:var(--text-small)] font-medium ${
                          featured ? "text-accent" : "text-white/90"
                        }`}
                      >
                        {plan.featuresLead}
                      </p>
                    )}

                    <ul className="flex flex-col gap-3">
                      {plan.features.map((feature, row) => (
                        <motion.li
                          key={`${feature}-${row}`}
                          initial={reduce ? false : { opacity: 0, x: -6 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.15 }}
                          transition={{ duration: fast + 0.15, ease, delay: 0.08 + row * 0.025 }}
                          className="flex items-start gap-3"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
                              featured
                                ? "bg-accent text-accent-foreground"
                                : "bg-accent/16 text-accent"
                            }`}
                          >
                            <Check size={11} strokeWidth={2.75} />
                          </span>
                          <span
                            className={`min-w-0 text-[length:var(--text-small)] leading-[1.45] ${
                              featured ? "text-white/92" : "text-white/80"
                            }`}
                          >
                            {feature}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Bottom Group: Best For Callout + CTA */}
                <div className="relative mt-auto pt-7">
                  {plan.bestFor && (
                    <div
                      className={`mb-6 rounded-[var(--radius)] border p-4 text-[length:var(--text-small)] leading-[1.58] ${
                        featured
                          ? "border-accent/30 bg-accent/[0.08] text-white/85"
                          : "border-white/10 bg-white/[0.04] text-white/70"
                      }`}
                    >
                      <span className={`font-semibold ${featured ? "text-accent" : "text-white"}`}>
                        Best for:{" "}
                      </span>
                      {plan.bestFor}
                    </div>
                  )}

                  {plan.button && (
                    <a
                      href={plan.button.href}
                      className={`group/btn inline-flex min-h-[3.1rem] w-full items-center justify-center gap-2 rounded-full px-6 text-[length:var(--text-small)] font-medium transition-all duration-300 ${
                        featured
                          ? "bg-accent text-accent-foreground shadow-[0_14px_38px_-14px_rgba(201,162,39,0.58)] hover:-translate-y-0.5 hover:brightness-105"
                          : "border border-white/18 bg-white/[0.06] text-white hover:-translate-y-0.5 hover:border-accent/55 hover:bg-white/12"
                      }`}
                    >
                      <span>{plan.button.text}</span>
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover/btn:translate-x-0.5"
                      />
                    </a>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ul>

        {/* Reassurance Footnote */}
        {footnote && (
          <motion.div {...rise(0.18)} className="mt-10 flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[length:var(--text-small)] text-white/75">
              {["No long-term contracts", "Live in days, not months", "Full CRM & calendar ownership"].map((point) => (
                <span key={point} className="inline-flex items-center gap-2">
                  <Check size={14} className="text-accent" strokeWidth={2.5} aria-hidden="true" />
                  <span>{point}</span>
                </span>
              ))}
            </div>
            <div className="inline-flex max-w-[46rem] items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-center backdrop-blur-sm">
              <ShieldCheck size={15} className="shrink-0 text-accent" aria-hidden="true" />
              <p className="text-[length:var(--text-small)] leading-[1.5] text-white/70">{footnote}</p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
