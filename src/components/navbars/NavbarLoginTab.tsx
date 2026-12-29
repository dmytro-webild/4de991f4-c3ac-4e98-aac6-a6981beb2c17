"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronRight, X } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import useMenuDialog from "@/components/kit/useMenuDialog";

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };

type NavbarLoginTabProps = {
  brand?: string;
  logoSrc?: string;
  navItems?: NavItem[];
  primaryButton?: Button;
  secondaryButton?: Button;
  loginButton?: Button;
  menuText?: string;
  closeText?: string;
};

const DEFAULT_ITEMS: NavItem[] = [
  { name: "Features", href: "#how-it-works" },
  { name: "Use cases", href: "#services" },
  { name: "Pricing", href: "#pricing" },
  { name: "Demo", href: "#contact" },
  { name: "Blog", href: "#blog" },
];

const NAV_HINTS: Record<string, string> = {
  "#how-it-works": "Three-step setup & workflow",
  "#services": "Websites, AI follow-up & CRM",
  "#pricing": "Plans & comparison",
  "#team": "Who builds your system",
  "#faq": "Setup, timing & answers",
  "#contact": "Book your free audit",
};

export default function NavbarLoginTab({
  brand = "Veyra",
  logoSrc,
  navItems = DEFAULT_ITEMS,
  primaryButton = { text: "Start for free", href: "#pricing" },
  secondaryButton = { text: "Log in", href: "#" },
  loginButton,
  menuText = "Menu",
  closeText = "Close",
}: NavbarLoginTabProps) {
  const isLoginExternal = loginButton ? /^https?:\/\//i.test(loginButton.href) : false;
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const hidden = useRef(false);
  const isDesktop = useRef(false);
  const y = useMotionValue("0%");
  const { scrollY } = useScroll();
  useMenuDialog(open, panelRef, () => setOpen(false));

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 55rem)");
    const sync = () => {
      isDesktop.current = mq.matches;
      if (!mq.matches && hidden.current) {
        hidden.current = false;
        animate(y, "0%", { duration: 0.2, ease });
      }
      if (mq.matches && open) {
        setOpen(false);
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [ease, open, y]);

  useMotionValueEvent(scrollY, "change", (now) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (plateRef.current) plateRef.current.dataset.solid = now > 24 ? "true" : "false";
    if (!isDesktop.current || open) {
      if (hidden.current) {
        hidden.current = false;
        animate(y, "0%", { duration: base * 0.5, ease });
      }
      return;
    }
    const hide = now > 120 && now > prev;
    if (hide === hidden.current || reduce) return;
    hidden.current = hide;
    animate(y, hide ? "-100%" : "0%", { duration: base * 0.7, ease });
  });

  const mark = (
    <span aria-hidden="true" className="relative flex size-6 shrink-0 items-center justify-center rounded-[0.4rem] bg-foreground text-background">
      <svg viewBox="0 0 16 16" className="size-3.5 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.5 12V4l9 8V4" />
      </svg>
      <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-accent" />
    </span>
  );

  return (
    <>
      <motion.nav aria-label="Main" style={{ y }} className="fixed inset-x-0 top-0 z-50">
        <div
          ref={plateRef}
          data-solid="false"
          className="border-b border-border/50 bg-background/85 backdrop-blur-xl transition-[background-color,border-color,backdrop-filter] duration-300 data-[solid=true]:border-border/90 data-[solid=true]:bg-background/94 lg:border-transparent lg:bg-transparent lg:backdrop-blur-none lg:data-[solid=true]:border-border/80 lg:data-[solid=true]:bg-background/80 lg:data-[solid=true]:backdrop-blur-xl"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: base, ease, delay: 0.1 }}
            className="mx-auto flex h-[3.85rem] w-[var(--container)] items-center justify-between gap-2.5 lg:h-[4.25rem] lg:gap-4"
          >
            <a href="#" aria-label={brand} className="flex min-w-0 shrink items-center gap-2 text-foreground lg:shrink-0 lg:gap-2.5">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={`${brand} logo`}
                  loading="eager"
                  decoding="async"
                  className="size-8 shrink-0 rounded-[0.5rem] bg-black object-contain ring-1 ring-foreground/10"
                />
              ) : (
                mark
              )}
              <p className="truncate font-heading text-[length:0.95rem] font-medium leading-none tracking-[-0.03em] sm:text-[length:1.05rem]">
                {brand}
              </p>
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`}>
                  <a
                    href={item.href}
                    className="whitespace-nowrap rounded-full px-3 py-2 text-[length:var(--text-small)] font-normal text-foreground/70 transition-colors duration-200 hover:bg-foreground/[0.045] hover:text-foreground xl:px-3.5"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex shrink-0 items-center gap-2">
              {secondaryButton && (
                <a href={secondaryButton.href} className="hidden whitespace-nowrap px-3 py-2 text-[length:var(--text-small)] font-medium text-foreground/75 transition-colors hover:text-foreground xl:inline-flex">
                  <p>{secondaryButton.text}</p>
                </a>
              )}
              {loginButton && (
                <a
                  href={loginButton.href}
                  target={isLoginExternal ? "_blank" : undefined}
                  rel={isLoginExternal ? "noopener noreferrer" : undefined}
                  className="btn-secondary hidden min-h-[2.35rem] px-4 text-[length:0.8125rem] lg:inline-flex"
                >
                  <p>{loginButton.text}</p>
                </a>
              )}
              {primaryButton && (
                <a
                  href={primaryButton.href}
                  aria-label={primaryButton.text}
                  className="inline-flex min-h-[2.35rem] items-center justify-center rounded-full bg-primary px-3.5 text-[0.75rem] font-medium leading-none text-primary-foreground whitespace-nowrap transition-opacity hover:opacity-90 active:scale-95 sm:px-4 lg:text-[length:0.8125rem]"
                >
                  <span>Free Audit</span>
                </a>
              )}
              <button
                type="button"
                aria-expanded={open}
                aria-label={open ? closeText : menuText}
                onClick={() => setOpen((value) => !value)}
                className="flex size-10 shrink-0 flex-col items-center justify-center gap-[0.3rem] rounded-full border border-border bg-card text-foreground transition-colors hover:border-foreground/25 active:scale-95 lg:hidden"
              >
                <div aria-hidden="true" className={`h-px w-4 bg-current transition-transform duration-300 ${open ? "translate-y-[0.19rem] rotate-45" : ""}`} />
                <div aria-hidden="true" className={`h-px w-4 bg-current transition-transform duration-300 ${open ? "-translate-y-[0.19rem] -rotate-45" : ""}`} />
              </button>
            </div>
          </motion.div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="nav-backdrop"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[65] bg-foreground/35 backdrop-blur-[2px] lg:hidden"
            />

            <motion.div
              key="sheet"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={menuText}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: -14 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease }}
              className="fixed inset-x-3 top-[0.65rem] z-[70] flex max-h-[calc(100svh-1.5rem)] flex-col overflow-hidden rounded-[1.5rem] border border-border bg-background shadow-[0_32px_90px_-24px_rgba(13,13,12,0.38)] lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-border/80 px-5 py-3.5">
                <span className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.09em] text-muted-foreground">
                  {menuText}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={closeText}
                  className="flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-foreground/25 active:scale-95"
                >
                  <X aria-hidden="true" size={16} />
                </button>
              </div>

              <div className="overflow-y-auto px-3 py-3">
                <ul className="flex flex-col gap-0.5">
                  {navItems.map((item, i) => {
                    const hint = NAV_HINTS[item.href];
                    return (
                      <motion.li
                        key={`${i}-${item.href}`}
                        initial={reduce ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.26, ease, delay: 0.04 + i * 0.03 }}
                      >
                        <a
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="group flex min-h-[3.25rem] items-center justify-between gap-3 rounded-[1rem] px-3 py-2.5 transition-colors hover:bg-card active:bg-secondary"
                        >
                          <div className="min-w-0">
                            <p className="font-heading text-[1.0625rem] font-medium leading-tight tracking-[-0.02em] text-foreground">
                              {item.name}
                            </p>
                            {hint && (
                              <p className="mt-0.5 truncate text-[0.75rem] text-muted-foreground">
                                {hint}
                              </p>
                            )}
                          </div>
                          <ChevronRight
                            aria-hidden="true"
                            size={16}
                            className="shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-foreground"
                          />
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>

                {(primaryButton || loginButton || secondaryButton) && (
                  <div className="mt-3 border-t border-border/80 px-1 pt-3.5 pb-1">
                    {primaryButton && (
                      <a
                        href={primaryButton.href}
                        onClick={() => setOpen(false)}
                        className="btn-primary w-full justify-between px-5"
                      >
                        <span className="text-left">{primaryButton.text}</span>
                        <ArrowRight aria-hidden="true" size={15} className="shrink-0" />
                      </a>
                    )}

                    {(secondaryButton || loginButton) && (
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {secondaryButton && (
                          <a
                            href={secondaryButton.href}
                            onClick={() => setOpen(false)}
                            className="btn-secondary min-h-[2.7rem] px-3 text-[0.8125rem]"
                          >
                            <span>{secondaryButton.text}</span>
                          </a>
                        )}
                        {loginButton && (
                          <a
                            href={loginButton.href}
                            target={isLoginExternal ? "_blank" : undefined}
                            rel={isLoginExternal ? "noopener noreferrer" : undefined}
                            onClick={() => setOpen(false)}
                            className="btn-secondary min-h-[2.7rem] gap-1.5 px-3 text-[0.8125rem]"
                          >
                            <span>{loginButton.text}</span>
                            {isLoginExternal && <ArrowUpRight aria-hidden="true" size={13} />}
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
