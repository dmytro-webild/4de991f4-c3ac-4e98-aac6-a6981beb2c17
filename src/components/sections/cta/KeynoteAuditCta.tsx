import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import PlanetGlowBackground from "@/components/backgrounds/PlanetGlowBackground";
import { useKitMotion } from "@/components/kit/kitMotion";

type KeynoteAuditCtaProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  className?: string;
};

export default function KeynoteAuditCta({
  eyebrow = "Digital Presence Audit",
  title = "Don’t let tonight’s inquiry wait until morning.",
  description = "We review your website, after-hours response path, CRM handoff, and booking flow — then show you exactly where leads slip through.",
  primaryButton = { text: "Request My Free Digital Presence Audit", href: "#contact" },
  secondaryButton = { text: "Replay the 8:47 p.m. demo", href: "#how-it-works" },
  className = "",
}: KeynoteAuditCtaProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  return (
    <section
      aria-label="Closing call to action"
      className={`relative isolate overflow-hidden bg-deep py-[clamp(6rem,4.5rem+6vw,11rem)] text-white ${className}`}
    >
      <PlanetGlowBackground
        className="absolute inset-0 -z-10"
        color="#c9a227"
        highlight="#f6e6b4"
        position="center"
        speed={0.65}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,transparent_0%,rgba(11,11,10,0.65)_72%,rgba(11,11,10,0.92)_100%)]"
      />

      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: base, ease }}
          className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.12em] text-accent"
        >
          {eyebrow}
        </motion.p>

        <motion.h2
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: base * 1.05, ease, delay: 0.08 }}
          className="mt-6 max-w-[16ch] font-heading text-[clamp(2.5rem,1.7rem+3.4vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.045em] text-white"
        >
          {title}
        </motion.h2>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: base * 0.95, ease, delay: 0.16 }}
          className="mt-6 max-w-[36rem] text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-white/75"
        >
          {description}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: base * 0.95, ease, delay: 0.24 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={primaryButton.href}
            className="group inline-flex min-h-[3.1rem] items-center justify-center gap-2.5 rounded-full bg-white px-7 text-[length:var(--text-small)] font-medium text-[#0d0d0c] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/90"
          >
            <span>{primaryButton.text}</span>
            <ArrowRight
              aria-hidden="true"
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </a>
          <a
            href={secondaryButton.href}
            className="inline-flex min-h-[3.1rem] items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-6 text-[length:var(--text-small)] font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/12"
          >
            <span>{secondaryButton.text}</span>
          </a>
        </motion.div>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: base * 0.9, ease, delay: 0.3 }}
          className="mt-6 text-[length:var(--text-label)] text-white/55"
        >
          No long-term contracts · Practical roadmap · Zero high-pressure pitch
        </motion.p>
      </div>
    </section>
  );
}
