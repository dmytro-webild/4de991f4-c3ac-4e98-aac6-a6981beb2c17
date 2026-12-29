import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Clock, ShieldCheck, Sparkle, X } from "lucide-react";
import Media from "@/components/kit/Media";
import { useKitMotion } from "@/components/kit/kitMotion";

export type ScenarioStory = {
  id: string;
  tab: string;
  industry: string;
  headline: string;
  metricValue: string;
  metricLabel: string;
  imageSrc: string;
  imageAlt: string;
  before: string[];
  after: string[];
  quote: string;
  author: string;
  role: string;
};

type OutcomeHighlight = {
  value: string;
  label: string;
  detail: string;
};

type ClientStoriesSpotlightProps = {
  label?: string;
  title?: string;
  accentTitle?: string;
  description?: string;
  note?: string;
  highlights?: OutcomeHighlight[];
  stories?: ScenarioStory[];
  ctaText?: string;
  ctaHref?: string;
  secondaryText?: string;
  secondaryHref?: string;
  className?: string;
};

const DEFAULT_HIGHLIGHTS: OutcomeHighlight[] = [
  {
    value: "< 45s",
    label: "Target first reply",
    detail: "Even after hours, on weekends, and during busy job windows",
  },
  {
    value: "24/7",
    label: "Active inquiry capture",
    detail: "Web forms, missed calls, ads, and SMS routed into one flow",
  },
  {
    value: "3 steps",
    label: "Inquiry to calendar",
    detail: "Engage, qualify, and offer real openings without phone tag",
  },
];

const DEFAULT_STORIES: ScenarioStory[] = [
  {
    id: "home-services",
    tab: "Home Services",
    industry: "Contractors & Remodeling",
    headline: "From missed evening estimates to booked site visits before morning.",
    metricValue: "2 min",
    metricLabel: "Typical inquiry-to-booking path",
    imageSrc: "https://img.b2bpic.net/free-photo/man-looking-concentrated-his-tablet_23-2148404385.jpg",
    imageAlt: "Man looking concentrated at his tablet",
    before: [
      "Evening quote requests waited in email until the crew returned",
      "Missed calls went to voicemail while on active job sites",
      "Estimates slipped between texts, spreadsheets, and call-backs",
    ],
    after: [
      "Sub-minute SMS and email reply confirms scope right away",
      "Missed-call text-back starts the conversation automatically",
      "Qualified homeowners pick an open estimate slot on the calendar",
    ],
    quote:
      "When we are on a roof or with a homeowner, nobody is watching the inbox. Having every missed call and web form answered right away changed how organized our week feels.",
    author: "Daniel Brooks",
    role: "Operations Director · Home Remodeling",
  },
  {
    id: "real-estate",
    tab: "Real Estate",
    industry: "Brokerages & Property Groups",
    headline: "Weekend buyers receive a calm, instant reply while interest is still warm.",
    metricValue: "100%",
    metricLabel: "After-hours inquiries answered",
    imageSrc: "https://img.b2bpic.net/free-photo/white-armchair_1048-4543.jpg",
    imageAlt: "White armchair",
    before: [
      "Saturday portal leads reached five agents at once — and waited",
      "Unqualified inquiries consumed hours of manual back-and-forth",
      "Showings were delayed by slow email scheduling threads",
    ],
    after: [
      "Brand-matched replies confirm timeline, area, and financing cues",
      "Hot buyers book buyer consultations directly on agent calendars",
      "Every transcript syncs into the CRM before the first call",
    ],
    quote:
      "Buyers decide fast on weekends. Now inquiries get answers, timeline questions are handled cleanly, and agents open Monday morning to scheduled consultations.",
    author: "Natalie Reyes",
    role: "Managing Broker · Residential Real Estate",
  },
  {
    id: "salons-wellness",
    tab: "Salons & Medspas",
    industry: "Beauty, Wellness & Clinics",
    headline: "Turn late-night social clicks into confirmed appointments with reminders.",
    metricValue: "24/7",
    metricLabel: "Automated booking & reminders",
    imageSrc: "https://img.b2bpic.net/free-photo/healthy-spa-concept-flowers-copy-space_23-2148481731.jpg",
    imageAlt: "Healthy spa concept and flowers copy space",
    before: [
      "Instagram and website clicks arrived after closing with no reply",
      "Front desk spent hours returning voicemails and texting confirmations",
      "Last-minute cancellations left prime chairs empty",
    ],
    after: [
      "Every inquiry gets instant answers and a direct booking link",
      "Automated SMS reminders help confirm appointments ahead of time",
      "Quiet lead reactivation invites past guests back on slow weeks",
    ],
    quote:
      "Our front desk can finally focus on the guests standing right in front of us instead of spending every break catching up on yesterday's DMs and voicemails.",
    author: "Maya Patel",
    role: "Studio Owner · Aesthetics & Wellness",
  },
  {
    id: "advisory",
    tab: "Advisory & Auto",
    industry: "Consulting, Legal & Specialty Auto",
    headline: "Give every high-ticket prospect a polished front office from the first click.",
    metricValue: "1 view",
    metricLabel: "Unified CRM & full handoff",
    imageSrc: "https://img.b2bpic.net/free-photo/man-using-tablet-work-while-his-female-colleagues-are-using-laptop_23-2149330956.jpg",
    imageAlt: "Man using a tablet to work while his female colleagues are using a laptop",
    before: [
      "High-value inquiries landed in scattered personal inboxes",
      "Prospects repeated their story across forms, emails, and calls",
      "Follow-ups stalled whenever senior partners traveled",
    ],
    after: [
      "Centralized intake captures scope, urgency, and contact details",
      "Instant qualification routes priority leads straight to the right desk",
      "Partners join every call with complete transcript context",
    ],
    quote:
      "First impressions matter before anyone books a consultation. Our intake path finally reflects the level of care we deliver once a client signs on.",
    author: "Grant Holloway",
    role: "Principal · Advisory Services",
  },
];

export default function ClientStoriesSpotlight({
  label = "Illustrative Outcomes",
  title = "See how every inquiry turns into",
  accentTitle = "a booked conversation.",
  description = "Explore representative workflows across service industries — comparing manual follow-up with NuvaLuxe's connected pipeline.",
  note = "Illustrative scenarios showing how NuvaLuxe workflows are structured for service businesses.",
  highlights = DEFAULT_HIGHLIGHTS,
  stories = DEFAULT_STORIES,
  ctaText = "Request My Free Digital Presence Audit",
  ctaHref = "#contact",
  secondaryText = "Compare Plans",
  secondaryHref = "#compare",
  className = "",
}: ClientStoriesSpotlightProps) {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();
  const [activeId, setActiveId] = useState<string>(stories[0]?.id ?? "");

  const active = stories.find((s) => s.id === activeId) ?? stories[0];

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base * 0.9, ease, delay },
  });

  if (!active) return null;

  return (
    <section
      aria-label="Illustrative workflow outcomes"
      className={`relative isolate overflow-hidden bg-deep py-[var(--section-space)] text-white ${className}`}
    >
      {/* Subtle champagne-gold atmospheric depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[34rem] w-[62rem] -translate-x-1/2 rounded-full bg-accent/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[6%] -z-10 size-72 rounded-full bg-accent/10 blur-[120px]"
      />

      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-12">
          <div className="min-w-0">
            <motion.div
              {...rise(0)}
              className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 backdrop-blur-sm"
            >
              <Sparkle size={11} fill="currentColor" className="text-accent" aria-hidden="true" />
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.12em] leading-none text-accent">
                {label}
              </p>
            </motion.div>

            <motion.h2
              {...rise(0.06)}
              className="mt-5 max-w-[18ch] font-heading text-[length:var(--text-h1)] font-medium leading-[1.04] tracking-[-0.045em] text-white"
            >
              {title}{" "}
              {accentTitle && (
                <span className="bg-gradient-to-r from-accent via-[#f1dca0] to-accent bg-clip-text text-transparent">
                  {accentTitle}
                </span>
              )}
            </motion.h2>
          </div>

          <motion.div {...rise(0.12)} className="min-w-0">
            <p className="text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-white/70">
              {description}
            </p>
            <p className="mt-3 text-[length:var(--text-label)] leading-[1.45] text-white/45">
              {note}
            </p>
          </motion.div>
        </div>

        {/* Highlights Strip */}
        <motion.div
          {...rise(0.16)}
          className="mt-[clamp(2rem,4vw,3rem)] grid divide-y divide-white/10 overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] backdrop-blur-sm md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {highlights.map((item) => (
            <div key={item.label} className="flex flex-col gap-2 px-6 py-6 sm:px-7">
              <p className="font-heading text-[clamp(2rem,1.5rem+1.6vw,2.75rem)] font-medium leading-none tracking-[-0.045em] tabular-nums text-accent">
                {item.value}
              </p>
              <p className="mt-1 text-[length:var(--text-body)] font-medium text-white">
                {item.label}
              </p>
              <p className="text-[length:var(--text-small)] leading-[1.5] text-white/60">
                {item.detail}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Interactive Industry Tabs */}
        <motion.div
          {...rise(0.2)}
          role="tablist"
          aria-label="Select business scenario"
          className="-mx-1 mt-8 flex flex-nowrap gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:mx-0 sm:mt-10 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {stories.map((story) => {
            const isActive = story.id === active.id;
            return (
              <button
                key={story.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(story.id)}
                className={`relative z-10 inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full px-5 py-2.5 text-[length:var(--text-small)] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? "text-accent-foreground"
                    : "border border-white/15 bg-white/[0.04] text-white/75 hover:border-white/30 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="stories-tab-pill"
                    aria-hidden="true"
                    transition={{ duration: base * 0.55, ease }}
                    className="absolute inset-0 -z-10 rounded-full bg-accent shadow-[0_12px_30px_-10px_rgba(201,162,39,0.55)]"
                  />
                )}
                <span>{story.tab}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Active Spotlight Card */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.article
              key={active.id}
              role="tabpanel"
              aria-label={active.tab}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease }}
              className="grid overflow-hidden rounded-[var(--radius-card)] border border-white/12 bg-gradient-to-br from-[#171612] via-[#11110e] to-[#0d0d0b] lg:grid-cols-12"
            >
              {/* Photo Column */}
              <div className="relative min-h-[20rem] overflow-hidden lg:col-span-5 lg:min-h-full">
                <Media
                  src={active.imageSrc}
                  alt={active.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0d0b]/95 via-[#0d0d0b]/35 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 sm:p-7">
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3.5 py-1.5 text-[length:var(--text-label)] font-medium text-white backdrop-blur-md">
                    <Clock size={12} className="text-accent" aria-hidden="true" />
                    <span>{active.industry}</span>
                  </div>

                  <div className="rounded-[1rem] border border-accent/35 bg-black/55 p-4 backdrop-blur-md">
                    <p className="font-heading text-[clamp(1.75rem,1.4rem+1vw,2.25rem)] font-medium leading-none tracking-[-0.04em] tabular-nums text-accent">
                      {active.metricValue}
                    </p>
                    <p className="mt-1.5 text-[length:var(--text-small)] text-white/85">
                      {active.metricLabel}
                    </p>
                  </div>
                </div>
              </div>

              {/* Details & Comparison Column */}
              <div className="flex flex-col justify-between gap-7 p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  <h3 className="font-heading text-[clamp(1.5rem,1.15rem+1vw,2.125rem)] font-medium leading-[1.15] tracking-[-0.03em] text-white">
                    {active.headline}
                  </h3>

                  {/* Before vs After */}
                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[1rem] border border-white/10 bg-white/[0.03] p-5">
                      <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.1em] text-white/50">
                        Before NuvaLuxe
                      </p>
                      <ul className="mt-3.5 space-y-3">
                        {active.before.map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-[length:var(--text-small)] leading-[1.48] text-white/60">
                            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/45">
                              <X size={10} aria-hidden="true" />
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-[1rem] border border-accent/35 bg-accent/[0.06] p-5">
                      <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.1em] text-accent">
                        With NuvaLuxe
                      </p>
                      <ul className="mt-3.5 space-y-3">
                        {active.after.map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-[length:var(--text-small)] leading-[1.48] text-white/90">
                            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                              <Check size={10} strokeWidth={3} aria-hidden="true" />
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Pull Quote */}
                <div className="border-t border-white/10 pt-6">
                  <blockquote className="text-balance text-[length:var(--text-body)] leading-[1.6] text-white/85">
                    “{active.quote}”
                  </blockquote>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-[length:var(--text-small)] font-medium text-white">
                        {active.author}
                      </p>
                      <p className="text-[length:var(--text-label)] text-white/55">
                        {active.role}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[0.7rem] text-white/60">
                      Sample perspective
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Bottom Sales CTA Bar */}
        <motion.div
          {...rise(0.24)}
          className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] px-6 py-6 sm:flex-row sm:items-center sm:px-8"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="text-[length:var(--text-body)] font-medium text-white">
                Want to see how this applies to your inquiry path?
              </p>
              <p className="mt-0.5 text-[length:var(--text-small)] text-white/60">
                Get a practical Digital Presence Audit — no long-term contracts, zero pressure.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <a
              href={secondaryHref}
              className="inline-flex min-h-[2.85rem] items-center justify-center rounded-full border border-white/20 bg-white/[0.05] px-5 text-[length:var(--text-small)] font-medium text-white transition-colors hover:border-white/40 hover:bg-white/10"
            >
              {secondaryText}
            </a>
            <a
              href={ctaHref}
              className="group inline-flex min-h-[2.85rem] items-center justify-center gap-2 rounded-full bg-accent px-6 text-[length:var(--text-small)] font-medium text-accent-foreground shadow-[0_12px_32px_-12px_rgba(201,162,39,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
            >
              <span>{ctaText}</span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
