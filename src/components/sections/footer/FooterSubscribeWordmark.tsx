import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";

type Link = { text: string; href: string };
type Column = { title: string; links: Link[] };

type FooterSubscribeWordmarkProps = {
  brand?: string;
  wordmark?: string;
  logoSrc?: string;
  description?: string;
  subscribe?: { label?: string; placeholder?: string; button?: string };
  successText?: string;
  sendingText?: string;
  errorText?: string;
  columns?: Column[];
  socials?: Link[];
  copyright?: string;
  className?: string;
};

const DEFAULT_COLUMNS: Column[] = [
  { title: "Product", links: [{ text: "Overview", href: "#" }, { text: "Insights", href: "#" }, { text: "Integrations", href: "#integrations" }, { text: "Pricing", href: "#pricing" }] },
  { title: "Company", links: [{ text: "About", href: "#" }, { text: "Customers", href: "#testimonial" }, { text: "Careers", href: "#" }, { text: "Contact", href: "#contact" }] },
  { title: "Resources", links: [{ text: "Guides", href: "#blog" }, { text: "Changelog", href: "#" }, { text: "Help center", href: "#faq" }, { text: "Status", href: "#" }] },
  { title: "Legal", links: [{ text: "Privacy", href: "#" }, { text: "Terms", href: "#" }, { text: "Security", href: "#" }] },
];

export default function FooterSubscribeWordmark({
  brand = "Veyra",
  wordmark,
  logoSrc,
  description = "One calm view of your money, built for small teams.",
  subscribe = { placeholder: "you@company.com", button: "Subscribe" },
  successText = "Subscribed",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  columns = DEFAULT_COLUMNS,
  socials = [
    { text: "X / Twitter", href: "#" },
    { text: "LinkedIn", href: "#" },
    { text: "Dribbble", href: "#" },
  ],
  copyright = "© 2026 Veyra. All rights reserved.",
  className = "",
}: FooterSubscribeWordmarkProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const ref = useRef<HTMLElement>(null);
  const [openCol, setOpenCol] = useState<number | null>(0);
  const form = useSiteForm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wordY = useTransform(scrollYProgress, [0, 1], ["30%", "22%"]);

  const rise = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay: i * 0.06 },
  });

  return (
    <section ref={ref} aria-label="Footer" className={`relative overflow-hidden pt-[var(--section-space)] ${className}`}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
          <motion.div {...rise(0)} className="max-w-[26rem]">
            <a href="#" aria-label={brand} className="flex items-center gap-3 text-foreground">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={`${brand} logo`}
                  loading="lazy"
                  decoding="async"
                  className="size-9 shrink-0 rounded-[0.55rem] bg-black object-contain ring-1 ring-foreground/10"
                />
              ) : (
                <span aria-hidden="true" className="relative flex size-8 shrink-0 items-center justify-center rounded-[0.5rem] bg-foreground text-background">
                  <svg viewBox="0 0 16 16" className="size-4 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3.5 12V4l9 8V4" />
                  </svg>
                  <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-accent" />
                </span>
              )}
              <p className="font-heading text-[length:var(--text-h3)] font-medium leading-none tracking-[-0.03em]">{brand}</p>
            </a>
            {description && <p className="mt-5 text-balance text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">{description}</p>}
            {subscribe.label && (
              <p className="mt-6 text-[length:var(--text-small)] font-medium text-foreground">
                {subscribe.label}
              </p>
            )}
            <form onSubmit={form.onSubmit} className={`${subscribe.label ? "mt-2.5" : "mt-6"} flex min-h-12 w-full max-w-[23rem] overflow-hidden rounded-full border border-border bg-card p-1`}>
              {form.honeypot}
              <input type="hidden" name="topic" value="Newsletter signup" />
              <input
                type="email"
                name="email"
                required
                aria-label={subscribe.placeholder ?? "Email"}
                placeholder={subscribe.placeholder}
                className="min-w-0 flex-1 bg-transparent px-4 text-[length:var(--text-small)] text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="shrink-0 whitespace-nowrap rounded-full bg-primary px-5 text-[length:var(--text-small)] font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                {form.sent ? "Subscribed" : form.sending ? "Subscribing..." : subscribe.button}
              </button>
            </form>
            {(form.sent || form.failed || form.sending) && (
              <p aria-live="polite" className="mt-2 px-1 text-[length:var(--text-label)] text-muted-foreground">
                {form.sent ? successText : form.failed ? errorText : sendingText}
              </p>
            )}
          </motion.div>

          {/* Mobile: Simplified collapsible accordions */}
          <div className="divide-y divide-border/80 border-y border-border/80 sm:hidden">
            {columns.map((column, i) => {
              const isOpen = openCol === i;
              return (
                <div key={`mobile-${column.title}-${i}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenCol(isOpen ? null : i)}
                    className="flex min-h-[3.25rem] w-full items-center justify-between gap-3 py-3 text-left"
                  >
                    <span className="text-[length:var(--text-body)] font-medium text-foreground">
                      {column.title}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      size={17}
                      className={`shrink-0 text-muted-foreground transition-transform duration-200 ${isOpen ? "rotate-180 text-foreground" : ""}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.ul
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease }}
                        className="overflow-hidden pb-3"
                      >
                        {column.links.map((link, j) => (
                          <li key={`${link.text}-${j}`}>
                            <a
                              href={link.href}
                              className="flex min-h-[2.65rem] items-center text-[length:var(--text-small)] text-muted-foreground transition-colors hover:text-foreground active:text-foreground"
                            >
                              {link.text}
                            </a>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Tablet & Desktop: Original 4-column grid */}
          <div className="hidden gap-x-6 gap-y-10 sm:grid sm:grid-cols-4">
            {columns.map((column, i) => (
              <motion.div key={`${column.title}-${i}`} {...rise(1 + i)}>
                <p className="text-[length:var(--text-small)] text-muted-foreground">{column.title}</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {column.links.map((link, j) => (
                    <li key={`${link.text}-${j}`}>
                      <a href={link.href} className="text-[length:var(--text-body)] text-foreground/90 transition-colors hover:text-foreground">
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: base, ease }}
          className="mt-[clamp(2.5rem,6vw,5rem)] h-px origin-left bg-border"
        />
        <motion.div {...rise(2)} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[length:var(--text-small)] text-muted-foreground">{copyright}</p>
          {socials.length > 0 && (
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {socials.map((social, i) => (
                <li key={`${social.text}-${i}`}>
                  <a href={social.href} className="whitespace-nowrap text-[length:var(--text-small)] text-muted-foreground transition-colors hover:text-foreground">
                    {social.text}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </div>

      <div aria-hidden="true" className="relative mt-[clamp(1rem,3vw,3rem)] flex h-[16vw] justify-center overflow-hidden">
        <motion.p
          style={reduce ? { y: "18%" } : { y: wordY }}
          className="font-heading whitespace-nowrap text-[length:21vw] font-medium leading-[0.8] tracking-[-0.06em] text-foreground/[0.065] will-change-transform"
        >
          {wordmark ?? brand}
        </motion.p>
      </div>
    </section>
  );
}
